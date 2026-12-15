# Changed — Bundle Modifications Report (Part 004 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `4 / 77` (**323** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L79-L102` → after: `L45-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L45-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L45-L69) · [Before (L79-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L79-L102)

```diff
-       } = (0, zO.B)();
-       return (0, hO.jsxs)("div", {
-         className: "SchematicList",
-         children: [yO && (0, hO.jsx)(nO.d, {}), !yO && 0 === EO.length && (0, hO.jsx)("div", {
-           className: "NoSchematicsText",
-           children: HO("worldBuilder:noSavedSchematic")
-         }), !yO && EO.map((OO => (0, hO.jsx)(dO.d, {
-           source: {
-             type: "schematic",
-             schematic: OO
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             kO(OO)
-           },
- ... (8 more removed lines; see GitHub link above)
+       } = DD;
+       const yD = xD.c.map((DD => {
+         const JD = uD[DD];
+         return {
+           value: DD,
+           label: (0, dD.jsxs)(dD.Fragment, {
+             children: [(0, dD.jsx)("span", {
+               className: "ShaderPackChoiceTitle",
+               children: eD(JD.title)
+             }), (0, dD.jsx)("span", {
+               className: "ShaderPackChoiceSubtitle",
+               children: "custom" === DD && null !== tD ? (0, UD.f)(eD, "shaderPack:customSubtitlePack", {
+                 name: tD
+               }) : eD(JD.subtitle)
+             })]
+           }),
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L108-L112` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L92-L93) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L108-L112)

```diff
-         ownedSchematics: yO,
-         currentWorldSchematicId: EO,
-         onClose: LO
-       } = OO;
-       const {
+         diagnostics: JD,
+         more: FD = 0,
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L114-L136` → after: `L95-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L95-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L95-L112) · [Before (L114-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L114-L136)

```diff
-       } = (0, zO.B)(), [dO, tO] = (0, kO.useState)(null);
-       return (0, hO.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === dO && (0, hO.jsxs)(hO.Fragment, {
-           children: [(0, hO.jsx)(QO.c, {
-             role: "heading",
-             "aria-level": 1,
-             children: nO("worldBuilder:schematicList")
-           }), (0, hO.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, hO.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: nO("worldBuilder:clickSchematicForOptions")
-             }), (0, hO.jsx)(HO.b, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
- ... (7 more removed lines; see GitHub link above)
+       } = DD;
+       return (0, UD.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [JD.map(((DD, JD) => {
+           const FD = (0, sD.d)(DD),
+             dD = function(DD, JD) {
+               const FD = (0, sD.c)(null !== DD && void 0 !== DD ? DD : []);
+               if (0 === FD.length) return null;
+               return FD.map((DD => DD.map((DD => JD(xD[DD]))).join(", "))).join("; ")
+             }(DD.variants, kD);
+           return (0, UD.jsxs)("li", {
+             children: [FD && (0, UD.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: FD
+             }), DD.message, dD && (0, UD.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L139-L148` → after: `L115-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L115-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L115-L119) · [Before (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L139-L148)

```diff
-           })]
-         }), null !== dO && (0, hO.jsx)(BO.i, {
-           schematic: dO,
-           inSourceWorld: dO.schematicId === EO,
-           onSchematicUpdate: OO => {
-             tO(OO)
-           },
-           onClose: () => {
-             tO(null), LO()
-           }
+           }, JD)
+         })), FD > 0 && (0, UD.jsx)("li", {
+           children: kD("shaderPack:moreErrors", {
+             count: String(FD)
+           })
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L155-L187` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L126-L129) · [Before (L155-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L155-L187)

```diff
-         ownedSchematics: yO,
-         currentWorldSchematicId: EO,
-         onClose: kO
-       } = OO;
-       LO.NotificationProvider.showCustomPopup({
-         body: OO => (0, hO.jsx)(tO, {
-           ownedSchematics: yO,
-           currentWorldSchematicId: EO,
-           onClose: OO
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: kO,
-         unlockPointerKey: "schematicListPopup"
-       })
-     }
-   },
- ... (17 more removed lines; see GitHub link above)
+         className: JD,
+         label: FD,
+         diagnostics: sD,
+         t: xD
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L189-L209` → after: `L131-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L131-L139) · [Before (L189-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L189-L209)

```diff
-       const EO = (0, BO.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         kO = (0, HO.g)(yO, EO),
-         VO = (0, dO.f)(kO),
-         tO = void 0 !== VO.blurhash;
-       return (0, hO.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [VO.isLoading && !tO && (0, hO.jsx)(nO.d, {
-           loaderType: "Secondary"
-         }), !VO.failed && (null !== VO.src || tO) && (0, hO.jsx)("div", {
-           className: LO()("SchematicImage", QO.h, {
-             SchematicImageFadeIn: VO.fadeIn && !tO
-           }),
-           style: (0, QO.e)(VO),
-           children: (0, hO.jsx)(QO.b, {
-             image: VO
-           })
- ... (5 more removed lines; see GitHub link above)
+       return 0 === sD.length ? null : (0, UD.jsxs)(UD.Fragment, {
+         children: [(0, UD.jsxs)("div", {
+           className: JD,
+           children: [(0, UD.jsx)(kD.e, {
+             name: "triangle-exclamation"
+           }), " ", xD(FD)]
+         }), (0, UD.jsx)(dD, {
+           diagnostics: sD,
+           t: xD
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L214` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L144) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L214)

```diff
-   7479: (OO, yO, EO) => {
+   9471: (DD, JD, FD) => {
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L218-L219` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L149-L150) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L218-L219)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L221-L230` → after: `L152-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L152-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L152-L160) · [Before (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L221-L230)

```diff
-       nO = EO(7438),
-       dO = EO(1772),
-       BO = EO(1358),
-       HO = EO(5698),
-       QO = EO(5813),
-       hO = EO(1674),
-       VO = EO(5700),
-       tO = EO(7483),
-       gO = EO(7491),
-       wO = EO(1265);
+       xD = FD(7723),
+       dD = FD(1875),
+       uD = FD(1788),
+       pD = FD(1447),
+       zD = FD(9476),
+       jD = FD(5924),
+       tD = FD(7772),
+       eD = FD(7781),
+       yD = FD(1349);
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L234-L238` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L164-L167) · [Before (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L234-L238)

```diff
-         folderName: yO,
-         onTexturePackUpdated: LO,
-         disabled: bO = !1,
-         maxFileSizeMb: DO,
-         packOwner: UO
+         busy: JD,
+         disabled: FD,
+         onFiles: kD,
+         footer: sD
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L242-L281` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L171) · [Before (L242-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L242-L281)

```diff
-       } = (0, BO.B)(), [KO, cO] = (0, kO.useState)(!1), [FO, fO] = (0, kO.useState)(null), [GO, ZO] = (0, kO.useState)(null), vO = (0, kO.useRef)(null);
-       async function JO(OO) {
-         cO(!0);
-         try {
-           const yO = await (0, HO.m)(OO);
-           if ("customGame" === UO && (0, QO.f)(yO)) return void fO(RO(QO.b));
-           if (void 0 !== DO) {
-             const OO = JSON.stringify(yO).length / 1048576;
-             if (OO > DO) return void fO(RO("customTexturePack:packTooBig", {
-               size: OO.toFixed(1),
-               max: DO
-             }))
-           }
-           fO(null), ZO(null), LO(yO), vO.current = yO,
-             function(OO, yO) {
-               const kO = OO.modelOverrides;
- ... (24 more removed lines; see GitHub link above)
+       } = (0, pD.I)(), {
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L286` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L176) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L286)

```diff
-       } = (0, nO.b)({
+       } = (0, xD.d)({
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L294-L309` → after: `L184-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L184-L190) · [Before (L294-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L294-L309)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, wO.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [RO("settingsMenu:customTextureWarning"), ".", (0, wO.jsx)("br", {}), RO("settingsMenu:viewDocumentation"), ":", " ", (0, wO.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), FO && (0, wO.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [RO("general:error"), ": ", FO]
-         }), GO && (0, wO.jsx)("div", {
-           className: "CustomTextureError",
-           children: GO
-         }), (0, wO.jsxs)("div", {
+         ...jD({
+           className: UD()("ShaderPackDropZone", {
+             ActiveDrag: hD,
+             Disabled: FD
+           })
+         }),
+         children: [(0, yD.jsx)("input", {
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L311-L333` → after: `L192-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L192-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L192-L196) · [Before (L311-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L311-L333)

```diff
-             className: zO()("CustomTextureFolderUpload", {
-               ActiveDrag: jO,
-               Disabled: bO
-             })
-           }),
-           children: [(0, wO.jsx)("input", {
-             ...mO({
-               webkitdirectory: "true"
-             })
-           }), KO && (0, wO.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, wO.jsx)(dO.d, {})
-           }), !KO && !jO && yO && (0, wO.jsxs)(wO.Fragment, {
-             children: [(0, wO.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, wO.jsx)(hO.c, {
- ... (7 more removed lines; see GitHub link above)
+             webkitdirectory: "true"
+           })
+         }), (0, yD.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [JD && (0, yD.jsx)(dD.c, {}), !JD && (0, yD.jsxs)(yD.Fragment, {
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L335-L336` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L198-L199) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L335-L336)

```diff
-               className: "CustomTextureFolderUploadIcon",
-               children: (0, wO.jsx)(hO.c, {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, yD.jsx)(uD.e, {
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L340-L341` → after: `L203-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L203-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L203-L208) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L340-L341)

```diff
-               className: "CustomTextureFolderUploadInstructions",
-               children: RO((0, gO.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               className: "ShaderPackDropZoneInstructions",
+               children: zD((0, eD.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, yD.jsx)(eD.e, {
+               disabled: FD,
+               openFolderPicker: rD,
+               onFiles: kD
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L378-L389` → after: `L224-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L224-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L224-L238) · [Before (L378-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L378-L389)

```diff
-       } = (0, zO.B)(), hO = (0, kO.useRef)(null);
-       return (0, BO.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, BO.jsx)("input", {
-           ref: hO,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(OO) {
-             const yO = Array.from(OO.target.files);
-             OO.target.value = "", nO(yO)
+       } = (0, pD.I)(), [FD, sD] = (0, kD.useState)(!1), [UD, xD] = (0, kD.useState)(null), dD = (0, kD.useRef)(!1);
+       return {
+         loading: FD,
+         error: UD,
+         setError: xD,
+         onFiles: async function(FD) {
+           if (!dD.current) {
+             dD.current = !0, sD(!0), xD(null);
+             try {
+               await DD(await (0, zD.d)(FD))
+             } catch (kD) {
+               kD instanceof jD.d ? xD((0, tD.f)(JD, kD.translationKey, kD.params)) : (console.error("Failed to load the shader pack", kD), xD(JD("shaderPack:unexpectedError")))
+             } finally {
+               dD.current = !1, sD(!1)
+             }
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L391-L402` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L240-L241) · [Before (L391-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L391-L402)

```diff
-         }), HO() && (0, BO.jsx)(LO.d, {
-           disabled: yO,
-           onClick: EO,
-           children: QO("general:chooseFolder")
-         }), (0, BO.jsx)(LO.d, {
-           disabled: yO,
-           onClick: () => {
-             (0, dO.f)(hO.current)
-           },
-           children: QO("general:chooseZip")
-         })]
-       })
+         }
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L405` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L244) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L405)

```diff
-   7470: (OO, yO, EO) => {
+   44748: (DD, JD, FD) => {
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L407-L408` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L246-L247) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L407-L408)

```diff
-       e: () => wO,
-       f: () => bO
+       c: () => GD,
+       e: () => BD
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L410-L421` → after: `L249-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L249-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L249-L259) · [Before (L410-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L410-L421)

```diff
-     var kO = EO(5698),
-       LO = EO(2799),
-       zO = EO(58),
-       nO = EO(1230),
-       dO = EO.n(nO),
-       BO = EO(1431),
-       HO = EO(1772),
-       QO = EO(5689),
-       hO = EO(1631),
-       VO = EO(7479),
-       tO = EO(7499),
-       gO = EO(1265);
+     var kD = FD(66),
+       sD = FD(1952),
+       UD = FD(1942),
+       xD = FD(18),
+       dD = FD(2711),
+       uD = FD(2088),
+       pD = FD(121),
+       zD = FD(105),
+       jD = FD(39045),
+       tD = FD(7630),
+       eD = FD(1349);
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L424-L425` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L262-L266) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L424-L425)

```diff
-       var OO;
-       const [, yO] = (0, zO.useReducer)((OO => OO + 1), 0);
+       const {
+         gameState: DD
+       } = (0, xD.p)(["gameState"]);
+       return "landingPage" === DD || "studio" === DD ? "inPlace" : zD.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L427-L433` → after: `L268-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L268-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L268-L275) · [Before (L427-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L427-L433)

```diff
-       function EO(OO) {
-         QO.c.setFromJson(OO, "player");
-         const EO = QO.c.saveTexturePack(),
-           kO = QO.c.toJson();
-         EO.then((OO => {
-           OO && (0, tO.d)(kO)
-         })), yO()
+     function hD() {
+       const {
+         pathname: DD,
+         search: JD
+       } = (0, sD.p)();
+       return function() {
+         let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${DD}${JD}`;
+         (0, tD.J)(FD), (0, uD.i)()
```

#### 28. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L435-L450` → after: `L277-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L277-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L277-L292) · [Before (L435-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L435-L450)

```diff
-       async function nO(OO) {
-         if (QO.c.getId() !== OO.metaData.id) {
-           if (QO.c.getId() === LO.n.CUSTOM && QO.c.getFromFolderName()) {
-             const OO = hO.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               destructive: !0,
-               confirmTooltip: "",
-               cancelText: "general:cancel",
-               cancelTooltip: ""
-             });
-             if (!0 !== await OO.getResult()) return
-           }
-           EO(OO)
-         }
+     }
+ 
+     function rD(DD) {
+       const JD = hD(),
+         FD = (0, UD.useNavigatePreserveSearch)(),
+         sD = (0, kD.useRef)(!1);
+       return kD => {
+         if ("newTab" !== DD) return "inPlace" === DD ? (JD(), void FD(kD)) : void(sD.current || (sD.current = !0, async function() {
+           const DD = "shaderPackListing:leaveGameToBrowse";
+           return dD.gameBridge.latest("connectedGame").replay ? (0, jD.d)(DD) : (0, jD.f)(DD)
+         }().then((DD => {
+           DD && (JD("/"), FD(kD))
+         })).finally((() => {
+           sD.current = !1
+         }))));
+         window.open(pD.currentUrl.mergeSearchParamsInto(kD), "_blank", "noopener")
```

#### 29. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L477-L480` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L298-L300) · [Before (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L477-L480)

```diff
-         id: yO,
-         isSelected: EO,
-         setSelected: nO,
-         disabled: QO = !1
+         to: JD,
+         className: FD,
+         children: kD
```

#### 30. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L482-L491` → after: `L302-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L302-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L302-L308) · [Before (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L482-L491)

```diff
-       const [hO, VO] = (0, zO.useState)(!0), [tO, wO] = (0, zO.useState)(""), [bO, DO] = (0, zO.useState)(""), [UO, RO] = (0, zO.useState)(""), KO = (0, zO.useRef)({});
-       return (0, zO.useEffect)((() => {
-         (0, kO.l)(yO).then((OO => {
-           var yO;
-           OO && (KO.current = OO, VO(!1), wO(KO.current.metaData.name), DO(KO.current.metaData.author), RO(null !== (yO = KO.current.metaData.previewImage) && void 0 !== yO ? yO : ""))
-         })).catch((OO => {
-           console.warn(`Failed to fetch texture pack ${yO}`, OO)
-         }))
-       }), [yO]), (0, gO.jsxs)(BO.b, {
-         level: 3,
+       const sD = yD(),
+         xD = hD(),
+         dD = rD(sD);
+       return "leaveGame" === sD ? (0, eD.jsx)("a", {
+         className: FD,
+         role: "link",
+         tabIndex: 0,
```

#### 31. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L500` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L311) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L500)

```diff
-           hO || QO || nO(KO.current)
+           dD(JD)
```

#### 32. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L502-L516` → after: `L313-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L313-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L313-L324) · [Before (L502-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L502-L516)

```diff
-         children: [(0, gO.jsx)("div", {
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: UO ? `url(${UO})` : void 0
-           }
-         }), hO && (0, gO.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, gO.jsx)(HO.d, {})
-         }), !hO && tO && (0, gO.jsx)("div", {
-           className: "TexturePackName",
-           children: tO
-         }), !hO && bO && (0, gO.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: bO
-         })]
+         onKeyDown: DD => {
+           "Enter" === DD.key && DD.target === DD.currentTarget && (DD.preventDefault(), dD(JD))
+         },
+         children: kD
+       }) : (0, eD.jsx)(UD.LinkPreserveSearch, {
+         to: JD,
+         className: FD,
+         target: "newTab" === sD ? "_blank" : void 0,
+         onClick: () => {
+           "inPlace" === sD && xD()
+         },
+         children: kD
```

#### 33. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L536-L573` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L328-L329) · [Before (L536-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L536-L573)

```diff
-     function nO(OO) {
-       return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
-     }
- 
-     function dO(OO) {
-       const yO = new Map(OO.map((OO => [BO(OO).join("."), OO])));
-       if (0 === yO.size) return [];
-       const EO = QO([...yO.values()]);
-       return 0 === EO[0].length ? [] : EO
-     }
- 
-     function BO(OO) {
-       return LO.map((yO => yO(OO)))
-     }
-     const HO = LO.map((OO => new Set(kO.f.map(OO)).size));
- 
- ... (22 more removed lines; see GitHub link above)
+     function BD() {
+       return rD(yD())
```

#### 34. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L576-L578` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L332-L334) · [Before (L576-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L576-L578)

```diff
-   54813: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       runClientGameMessage: () => xO
+   44752: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => jD
```

#### 35. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L580-L586` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L336) · [Before (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L580-L586)

```diff
-     var kO = EO(3217),
-       LO = EO(699),
-       zO = EO(3244),
-       nO = EO(1611),
-       dO = EO(37479),
-       BO = EO(7438),
-       HO = EO(1230),
+     var kD = FD(1319),
```

#### 36. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L588-L596` → after: `L338-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L338-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L338-L343) · [Before (L588-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L588-L596)

```diff
-       hO = EO(58),
-       VO = EO(1631),
-       tO = EO(1768),
-       gO = EO(404),
-       wO = EO(1358),
-       bO = EO(1674),
-       DO = EO(1431),
-       UO = EO(1461),
-       RO = EO(1265);
+       UD = FD(1862),
+       xD = FD(7630),
+       dD = FD(7772),
+       uD = FD(44748),
+       pD = FD(44750),
+       zD = FD(1349);
```

#### 37. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L600` → after: `L347-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L347-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L347-L353) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L600)

```diff
-         onFilePicked: yO
+         pack: JD,
+         keptAside: FD,
+         removeDisabled: kD,
+         YK: jD,
+         paused: tD,
+         t: eD,
+         ...yD
```

#### 38. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L603-L613` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L356-L359) · [Before (L603-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L603-L613)

```diff
-         t: EO
-       } = (0, wO.B)(), [kO, LO] = (0, hO.useState)(null), {
-         getRootProps: zO,
-         getInputProps: nO,
-         isDragActive: dO
-       } = (0, BO.b)({
-         onDrop: OO => {
-           OO.length > 0 && LO(OO[0])
-         },
-         useFsAccessApi: !1
-       }), HO = kO && kO.size > 1024 * gO.Gc;
+         name: hD,
+         author: rD,
+         description: GD
+       } = JD.manifest;
```

#### 39. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L615` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L361-L363) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L615)

```diff
-         className: "SchematicUploadContainer",
+         className: sD()("SettingBox ShaderPackSummary", {
+           KeptAside: FD
+         }),
```

#### 40. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L617-L626` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L365-L366) · [Before (L617-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L617-L626)

```diff
-           ...zO({
-             className: QO()("SchematicUpload", {
-               ActiveDrag: dO
-             })
-           }),
-           children: [(0, RO.jsx)("input", {
-             ...nO({
-               accept: ".bloxdschem"
-             })
-           }), !dO && kO ? (0, RO.jsxs)(RO.Fragment, {
+           className: "ShaderPackSummaryHeader",
+           children: [(0, zD.jsxs)("div", {
```

#### 41. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L628-L632` → after: `L368-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L368-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L368-L373) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L628-L632)

```diff
-               className: QO()("SchematicUploadIcon", "Active", {
-                 TooBig: HO
-               }),
-               children: (0, RO.jsx)(bO.c, {
-                 name: "file-lines"
+               className: "ShaderPackName",
+               children: hD
+             }), rD && (0, zD.jsx)("div", {
+               className: "ShaderPackAuthor",
+               children: (0, dD.f)(eD, "shaderPack:byAuthor", {
+                 author: rD
```

#### 42. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L634-L640` → after: `L375-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L375-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L375-L379) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L634-L640)

```diff
-             }), (0, RO.jsx)("div", {
-               className: "SchematicUploadInstructions Active",
-               children: kO.name
-             })]
-           }) : (0, RO.jsxs)(RO.Fragment, {
-             children: [(0, RO.jsx)("div", {
-               className: "SchematicUploadIcon",
+             }), GD && (0, zD.jsx)("div", {
+               className: "ShaderPackDescription",
+               children: GD
+             }), JD.listing && (0, zD.jsx)("div", {
+               className: "ShaderPackAuthor",
```

#### 43. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L642` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L381-L383) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L642)

```diff
-                 name: "up-from-bracket"
+                 to: (0, xD.eb)(JD.listing.packId),
+                 className: "ShaderPackListingLink",
+                 children: eD("shaderPackListing:openPackPage")
```

#### 44. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L649-L657` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L391-L394) · [Before (L649-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L649-L657)

```diff
-         }), (0, RO.jsx)(tO.j, {
-           disabled: HO || !kO,
-           className: "SchematicUploadButton",
-           onClick: () => {
-             !HO && kO && yO(kO)
-           },
-           children: HO ? EO("worldBuilder:fileTooBig", {
-             maxSizeKb: gO.Gc
-           }) : EO("worldBuilder:upload")
+         }), !FD && !tD && (0, zD.jsx)(pD.c, {
+           stored: JD,
+           t: eD,
+           ...yD
```

#### 45. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L662-L708` → after: `L432-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L432-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L432-L434) · [Before (L662-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L662-L708)

```diff
-     function cO(OO) {
-       let {
-         ownedSchematics: yO,
-         onClose: EO,
-         onChosenPreset: kO,
-         onChosenFile: LO
-       } = OO;
-       const {
-         t: zO
-       } = (0, wO.B)();
-       return (0, RO.jsxs)(RO.Fragment, {
-         children: [(0, RO.jsx)(UO.c, {
-           role: "heading",
-           "aria-level": 1,
-           children: zO("worldBuilder:loadSchematic")
-         }), (0, RO.jsxs)("div", {
- ... (31 more removed lines; see GitHub link above)
+     function yD(DD, JD, FD) {
+       const kD = void 0 !== JD.preset ? eD[DD] : void 0;
+       return void 0 !== kD ? kD : "failed" === DD && FD ? "shaderPack:notThisBrowser" : "failedRecheck" === DD && JD.listing ? "shaderPack:statusFailedRecheckListed" : tD[DD]
```

#### 46. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L716` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L438) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L716)

```diff
-       var yO;
+       var JD, FD;
```

#### 47. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L718-L724` → after: `L440-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L440-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L440-L444) · [Before (L718-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L718-L724)

```diff
-         ownedSchematics: EO,
-         onClose: kO,
-         onChosenEdit: LO,
-         onChosenNew: zO,
-         onChosenDownload: nO
-       } = OO;
-       const {
+         stored: kD,
+         checking: tD,
+         webGpuUsable: eD,
+         changePending: hD,
+         compiler: rD,
```

#### 48. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L726` → after: `L446-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L446-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L446-L453) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L726)

```diff
-       } = (0, wO.B)(), [HO, QO] = (0, hO.useState)("choose"), [VO, gO] = (0, hO.useState)(null), [bO, KO] = (0, hO.useState)(null);
+       } = DD;
+       const BD = (0, zD.h)(kD, tD, eD, hD, rD),
+         LD = "failed" === BD || "failedRecheck" === BD,
+         SD = LD || "wrongApiVersion" === BD || "noCompiler" === BD,
+         fD = "ready" === BD || "readyAfterReload" === BD,
+         nD = fD ? kD.validation.offInStrict : [],
+         qD = LD ? (0, uD.d)(kD.validation) : null,
+         ID = null !== (JD = null === qD || void 0 === qD ? void 0 : qD.warnings) && void 0 !== JD ? JD : fD && null !== (FD = kD.validation.warnings) && void 0 !== FD ? FD : [];
```

#### 49. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L728-L777` → after: `L455-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L455-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L455-L466) · [Before (L728-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L728-L777)

```diff
-         children: [(0, RO.jsx)(UO.c, {
-           role: "heading",
-           "aria-level": 1,
-           children: BO("worldBuilder:saveSchematic")
-         }), (0, RO.jsxs)("div", {
-           className: "SchematicPopupBody",
-           children: ["choose" === HO && (0, RO.jsxs)(RO.Fragment, {
-             children: [(0, RO.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: BO("worldBuilder:overwriteOneOfYourSchematics")
-             }), (0, RO.jsx)(DO.b, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
-               children: (0, RO.jsx)(dO.c, {
-                 schematics: EO,
-                 onSchematicPicked: OO => {
- ... (34 more removed lines; see GitHub link above)
+         children: [(0, jD.jsxs)("div", {
+           className: sD()("ShaderPackStatus", {
+             Ready: "ready" === BD,
+             Failed: SD
+           }),
+           children: ["ready" === BD && (0, jD.jsx)(xD.e, {
+             name: "circle-check"
+           }), SD && (0, jD.jsx)(xD.e, {
+             name: "triangle-exclamation"
+           }), "harnessBuild" === BD ? (0, dD.f)() : GD(yD(BD, kD, !0 === (null === qD || void 0 === qD ? void 0 : qD.forWarnings)), {
+             packVersion: String(kD.manifest.apiVersion),
+             version: String(UD.b)
```

#### 50. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L784-L864` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L499) · [Before (L784-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L784-L864)

```diff
-       let {
-         type: yO,
-         prepopName: EO,
-         ownedSchematics: kO,
-         onSubmit: LO,
-         onBack: zO
-       } = OO;
-       const {
-         t: nO
-       } = (0, wO.B)(), [dO, BO] = (0, hO.useState)(""), [HO, VO] = (0, hO.useState)(""), [gO, bO] = (0, hO.useState)(null), [DO, UO] = (0, hO.useState)(!0), KO = OO => {
-         var LO;
-         OO = null !== (LO = OO) && void 0 !== LO ? LO : dO;
-         const zO = (0, ZO.nb)(OO, "new" === yO || "existing" === yO && OO !== EO);
-         return zO ? (bO(nO(zO.translationKey, zO.params)), !1) : "new" === yO && kO.find((yO => yO.name === OO)) ? (bO(nO("worldBuilder:schematicAlreadyExists")), !1) : (bO(null), !0)
-       };
-       return (0, RO.jsxs)("div", {
- ... (65 more removed lines; see GitHub link above)
+       return null === DD ? "none" : (0, sD.isShaderPackPreset)(DD.preset) ? DD.preset : "custom"
```

#### 51. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L866-L903` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L501-L504) · [Before (L866-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L866-L903)

```diff
-     var pO = EO(1812),
-       mO = EO(1400),
-       jO = EO(1286);
-     async function sO(OO) {
-       var yO;
-       let EO;
-       try {
-         const yO = await jO.userContextManager.getCurrentUserContext();
-         EO = await pO.d.makeSocialApiRequest("/social/get-custom-game-live-counts", yO, {
-           schematicId: OO
-         })
-       } catch (zO) {
-         return console.warn("Couldn't count a custom game's players before saving over it", zO), !0
-       }
-       if (!((null === (yO = EO) || void 0 === yO ? void 0 : yO.players) >= 1)) return !0;
-       const kO = function(OO) {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function uD(DD, JD, FD, sD, xD) {
+       const dD = (0, UD.storedPackOutcome)(DD, xD);
+       return "none" === dD.kind ? "noCompiler" === dD.reason ? JD ? "checking" : "noCompiler" : "presetOff" === dD.reason ? (0, UD.shaderPackNeedsCheck)(DD, xD) ? pD(JD, FD) : "failedRecheck" : "otherApiVersion" === dD.reason ? "wrongApiVersion" : "failed" : (0, kD.j)() ? "harnes … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L911-L915` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L507-L512) · [Before (L911-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L911-L915)

```diff
-     function qO(OO) {
-       oO.gameBridge.send("sendChatMessage", {
-         Rd: `//export ${OO}`,
-         channelName: null
-       })
+     function pD(DD, JD) {
+       return DD ? "checking" : !1 === JD ? "noWebGpu" : "unchecked"
+     }
+ 
+     function zD(DD, JD, FD, kD) {
+       return FD || jD(DD, kD) || jD(JD, kD)
```

#### 53. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L919-L1086` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L516-L517) · [Before (L919-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L919-L1086)

```diff
-       if ("devDownloadJson" !== OO) ! function(OO, yO) {
-         const EO = iO.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, nO.e)().websocketUrl);
-         let BO = !1;
-         const HO = async (OO, yO) => {
-           if (BO) return;
-           BO = !0;
-           const {
-             gameNameWithVariation: kO,
-             lobbyName: LO
-           } = (0, nO.e)(), dO = {
-             gameNameWithVariation: kO,
-             lobbyName: LO
-           };
-           return await (0, jO.postJsonWithMetricsCookiesAndJsonResponse)(`${EO}/schematic/${OO}`, zO.r[OO].toBuffer({
-             ...dO,
-             ...yO
- ... (152 more removed lines; see GitHub link above)
+       const FD = (0, UD.storedPackOutcome)(DD, JD);
+       return "none" !== FD.kind || "noCompiler" === FD.reason || "presetOff" === FD.reason && null !== DD && null !== JD && (0, UD.shaderPackNeedsCheck)(DD, JD)
```

#### 54. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1089` → after: `L520-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L520-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L520-L585) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1089)

```diff
-   7505: (OO, yO, EO) => {
+   7630: (DD, JD, FD) => {
+     FD.d(JD, {
+       $: () => xD,
+       C: () => RD,
+       E: () => hD,
+       F: () => BD,
+       H: () => VD,
+       J: () => jD,
+       N: () => TD,
+       R: () => rD,
+       T: () => aD,
+       X: () => MD,
+       db: () => ND,
+       e: () => uD,
+       eb: () => pD,
+       hb: () => dD,
+ ... (50 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1091` → after: `L587-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L587-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L587-L595) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1091)

```diff
-       return nO(OO, yO)
+       return DD.withFeatures.includes(JD) ? "with" : DD.withoutFeatures.includes(JD) ? "without" : null
+     }
+ 
+     function BD(DD) {
+       return null === DD ? "with" : "with" === DD ? "without" : null
+     }
+ 
+     function LD(DD) {
+       return "with" === DD ? "only" : null === DD ? "include" : void 0
```

#### 56. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1095` → after: `L599-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L599-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L599-L604) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1095)

```diff
-       return nO(zO(OO), zO(yO))
+       const FD = GD(DD, JD),
+         kD = DD => DD.filter((DD => DD !== JD));
+       return {
+         withFeatures: null === FD ? [...DD.withFeatures, JD] : kD(DD.withFeatures),
+         withoutFeatures: "with" === FD ? [...DD.withoutFeatures, JD] : kD(DD.withoutFeatures)
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1099` → after: `L615-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L615-L618) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1099)

```diff
-       var yO, EO, kO, LO, zO;
+       var JD, FD, sD;
+       const xD = DD.get(fD),
+         dD = (null !== (JD = DD.get(qD)) && void 0 !== JD ? JD : ZD).split(","),
+         uD = DD.get(cD);
```

#### 58. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1101-L1108` → after: `L620-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L620-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L620-L626) · [Before (L1101-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1101-L1108)

```diff
-         textureOverrides: null !== (yO = OO.textureOverrides) && void 0 !== yO ? yO : {},
-         modelOverrides: null !== (EO = OO.modelOverrides) && void 0 !== EO ? EO : {},
-         skyBoxes: null !== (kO = OO.skyBoxes) && void 0 !== kO ? kO : {},
-         customCss: null !== (LO = OO.customCss) && void 0 !== LO ? LO : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (zO = OO.animations) && void 0 !== zO ? zO : {}
+         section: "favourites" === xD || "mine" === xD ? xD : "explore",
+         sort: null !== (FD = kD.C.find((JD => JD === DD.get(nD)))) && void 0 !== FD ? FD : CD,
+         withFeatures: hD.filter((DD => dD.includes(DD) && !dD.includes(`-${DD}`))),
+         withoutFeatures: hD.filter((DD => dD.includes(`-${DD}`))),
+         searchQuery: (null === (sD = DD.get(ID)) || void 0 === sD ? void 0 : sD.slice(0, kD.Q)) || null,
+         pageNumber: (0, UD.g)(DD.get(UD.c)),
+         banned: "only" === uD ? "with" : "include" === uD ? null : "without"
```

#### 59. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1113-L1118` → after: `L631-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L631-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L631-L661) · [Before (L1113-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1113-L1118)

```diff
-       if (OO === yO) return !0;
-       if ("object" !== typeof OO || "object" !== typeof yO || null === OO || null === yO || Array.isArray(OO) !== Array.isArray(yO)) return !1;
-       const EO = OO,
-         kO = yO,
-         LO = Object.keys(EO);
-       return LO.length === Object.keys(kO).length && LO.every((OO => Object.prototype.hasOwnProperty.call(kO, OO) && nO(EO[OO], kO[OO])))
+       var FD;
+       const kD = KD(JD);
+       (0, UD.j)(DD, fD, "explore" === JD.section ? null : JD.section), (0, UD.j)(DD, nD, JD.sort === CD ? null : JD.sort), (0, UD.j)(DD, qD, kD === ZD ? null : kD), (0, UD.j)(DD, ID, JD.searchQuery), (0, UD.j)(DD, cD, null !== (FD = LD(JD.banned)) && void 0 !== FD ? FD : null), ( … [truncated]
+     }
+ 
+     function TD(DD) {
+       const JD = new URLSearchParams;
+       return bD(JD, {
+         section: "explore",
+         sort: CD,
+         withFeatures: "strict" === DD ? [DD] : [DD, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${xD}?${JD.toString()}`
+ ... (15 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1122-L1123` → after: `L729-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L729-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L729-L832) · [Before (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1122-L1123)

```diff
-       f: () => kO
-     })
+       h: () => eD,
+       l: () => jD
+     });
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function zD(DD) {
+       var JD;
+       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
+         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
+       return kD ? {
+ ... (88 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1125` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L834) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1125)

```diff
-   7499: (OO, yO, EO) => {
+   7637: (DD, JD, FD) => {
```

#### 62. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1127-L1128` → after: `L836-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L836-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L836-L854) · [Before (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1127-L1128)

```diff
-       d: () => nO,
-       g: () => dO
+       C: () => UD,
+       G: () => dD,
+       I: () => xD,
+       M: () => kD,
+       O: () => tD,
+       Q: () => zD,
+       S: () => fD,
+       W: () => jD,
+       X: () => pD,
+       c: () => hD,
+       f: () => GD,
+       j: () => rD,
+       k: () => eD,
+       m: () => SD,
+       n: () => yD,
+       q: () => qD,
+ ... (3 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1130-L1132` → after: `L856-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L856-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L856-L881) · [Before (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1130-L1132)

```diff
-     var kO = EO(2799),
-       LO = EO(7505);
-     let zO = null;
+     const kD = ["forest", "desert", "water", "night", "cave"];
+     const sD = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       UD = ["popular", "updated", "newest"],
+ ... (10 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1135-L1136` → after: `L884-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L884-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L884-L895) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1135-L1136)

```diff
-       zO = {
-         pack: OO.metaData.id === kO.b ? null : OO
+       const JD = DD,
+         FD = null === JD || void 0 === JD ? void 0 : JD.files;
+       return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function yD(DD, JD) {
+       return {
+         apiVersion: JD.apiVersion,
+         name: DD.name,
+         author: DD.ownerName,
+         description: DD.description || null,
+         keepCircleShadows: !0 === JD.keepCircleShadows
```

#### 65. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1141` → after: `L902-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L902-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/137.js#L902-L921) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/137.js#L1141)

```diff
-       return !(null === zO || !(0, LO.f)(zO.pack, OO)) && (zO = null, !0)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+     }
+     const BD = "Screenshot generation failed.",
+       LD = "Its screenshots couldn't be generated:";
+ 
+     function SD(DD) {
+       var JD;
+       return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
+     }
+ 
+     function fD(DD, JD) {
+       return `shaderPacks/${DD}/${JD}.json`
+     }
+ 
+     function nD(DD, JD, FD, kD) {
+       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L4-L90) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   38374: (OO, yO, EO) => {
+   38137: (DD, JD, FD) => {
+     FD.d(JD, {
+       startHarnessShaderPack: () => jD
+     });
+     var kD = FD(7637),
+       sD = FD(5586),
+       UD = FD(5573),
+       xD = FD(9478),
+       dD = FD(5579),
+       uD = FD(5551),
+       pD = FD(5606),
+       zD = FD(9502);
+     async function jD(DD, JD) {
+       const {
+         stored: FD,
+         info: jD
+ ... (71 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11-L156` → after: `L96-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L96-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L96-L181) · [Before (L11-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L11-L156)

```diff
-     var kO = EO(58),
-       LO = EO(399),
-       zO = EO(4082),
-       nO = EO(1431),
-       dO = EO(1768),
-       BO = EO(1674),
-       HO = EO(1358),
-       QO = EO(21),
-       hO = EO(1245),
-       VO = EO(38378),
-       tO = EO(38386),
-       gO = EO(38409);
-     const wO = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function bO(OO, yO) {
-       const EO = 0 === OO.kills ? null : yO(1 === OO.kills && OO.finalKill ? "postMatch:potgFinalKill" : wO[Math.min(OO.kills, wO.length - 1)]);
- ... (130 more removed lines; see GitHub link above)
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function zD(DD) {
+       var JD;
+       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
+         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
+       return kD ? {
+         forWarnings: kD,
+         errors: FD,
+         warnings: []
+ ... (70 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L158-L231` → after: `L183-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L183-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L183-L195) · [Before (L158-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L158-L231)

```diff
-         })
-       }) : null
-     }));
- 
-     function uO() {
-       const OO = iO(),
-         yO = lO(),
-         {
-           crosshairGameView: EO
-         } = (0, QO.r)(["crosshairGameView"]);
-       return null === OO || !yO || EO ? null : (0, mO.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, mO.jsx)(xO, {
-           offer: OO,
-           close: () => {
-             oO(OO.key)
- ... (58 more removed lines; see GitHub link above)
+         };
+       return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
+     }
+ 
+     function yD(DD, JD, FD) {
+       return {
+         headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
+         ok: 0 === JD.length,
+         errors: JD.slice(0, uD),
+         moreErrors: Math.max(0, JD.length - uD),
+         offInStrict: FD.offInStrict,
+         warnings: FD.warnings
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L234` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L198) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L234)

```diff
-   38411: (OO, yO, EO) => {
+   7637: (DD, JD, FD) => {
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L236` → after: `L200-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L200-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L200-L209) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L236)

```diff
-       b: () => gO,
+       C: () => UD,
+       G: () => dD,
+       I: () => xD,
+       M: () => kD,
+       O: () => tD,
+       Q: () => zD,
+       S: () => fD,
+       W: () => jD,
+       X: () => pD,
+       c: () => hD,
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L240-L776` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L213) · [Before (L240-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L240-L776)

```diff
-       m: () => tO
-     });
-     var kO = EO(58),
-       LO = EO(1475),
-       zO = EO(21);
-     let nO = !1;
-     const dO = new LO.d;
- 
-     function BO() {
-       const [OO, yO] = (0, kO.useState)(nO);
-       return (0, kO.useEffect)((() => (yO(nO), dO.add(yO))), []), OO
-     }
-     const HO = 800;
- 
-     function QO(OO) {
-       return function(OO) {
- ... (521 more removed lines; see GitHub link above)
+       m: () => SD,
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L778-L779` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L215) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L778-L779)

```diff
-       r: () => HO,
-       s: () => QO,
+       q: () => qD,
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L784-L826` → after: `L220-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L220-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L220-L238) · [Before (L784-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L784-L826)

```diff
-     var kO = EO(58),
-       LO = EO(4692),
-       zO = EO(4185),
-       nO = EO(24),
-       dO = EO(6173);
-     const BO = 8,
-       HO = "InGameHeaderContainer",
-       QO = "TopRightElements",
-       hO = "TopRightAlerts";
- 
-     function VO(OO) {
-       const [yO] = (0, LO.c)(), [EO, zO] = (0, kO.useState)(!1);
-       return (0, kO.useLayoutEffect)((() => {
-         if (!OO) return;
-         const yO = document.querySelector(`.${HO}`),
-           EO = document.querySelector(`.${QO}`),
- ... (27 more removed lines; see GitHub link above)
+     const kD = ["forest", "desert", "water", "night", "cave"];
+     const sD = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       UD = ["popular", "updated", "newest"],
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L829` → after: `L241-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L241-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L241-L250) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L829)

```diff
-       return FO(OO).some((OO => fO(OO, yO)))
+       return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const zD = 64,
+       jD = 512,
+       tD = 18e5;
+ 
+     function eD(DD) {
+       const JD = DD,
+         FD = null === JD || void 0 === JD ? void 0 : JD.files;
+       return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L833-L840` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L254-L273) · [Before (L833-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L833-L840)

```diff
-       return FO(OO).some((OO => {
-         var EO;
-         return OO.getBoundingClientRect().bottom > yO.top && 0 !== (null === (EO = OO.closest(`.${dO.e}-exit`)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().height) && fO(OO, yO)
-       }))
-     }
- 
-     function FO(OO) {
-       return Array.from(OO.querySelectorAll(`:scope > .${dO.e} .NotificationToast`))
+       return {
+         apiVersion: JD.apiVersion,
+         name: DD.name,
+         author: DD.ownerName,
+         description: DD.description || null,
+         keepCircleShadows: !0 === JD.keepCircleShadows
+       }
+     }
+     const hD = "Bloxdhub",
+       rD = "https://bloxdhub.com/shaders";
+ 
+     function GD(DD) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+     }
+     const BD = "Screenshot generation failed.",
+       LD = "Its screenshots couldn't be generated:";
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L844-L1031` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/138.js#L277-L285) · [Before (L844-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/138.js#L844-L1031)

```diff
-       const EO = OO.getBoundingClientRect(),
-         kO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
-       return EO.width > 0 && yO.left < EO.right - kO + BO && yO.right > EO.left - kO - BO
-     }
-     const GO = {
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
- 
-     function ZO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
-         EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [dO, HO] = (0, kO.useState)(GO), QO = (0, kO.useRef)(null);
-       return (0, kO.useLayoutEffect)((() => {
- ... (172 more removed lines; see GitHub link above)
+       return `shaderPacks/${DD}/${JD}.json`
+     }
+ 
+     function nD(DD, JD, FD, kD) {
+       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
+     }
+ 
+     function qD(DD, JD, FD, kD) {
+       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139];
+ export const ids = [139, 188];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L4)

```diff
-   41363: (OO, yO, EO) => {
+   43768: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L7) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L8-L12)

```diff
-       g: () => tO,
-       j: () => KO,
-       n: () => VO,
-       o: () => RO,
-       r: () => DO
+       installListedShaderPack: () => jD
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L14-L289` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L9-L26) · [Before (L14-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L14-L289)

```diff
-     var kO = EO(38069),
-       LO = EO(4114),
-       zO = EO(4119),
-       nO = EO(11585),
-       dO = EO(1759),
-       BO = EO(40989),
-       HO = EO(58),
-       QO = EO(74),
-       hO = EO(1265);
- 
-     function VO() {
-       var OO;
-       return (0, dO.k)(LO.f, (0, LO.z)()), (0, hO.jsx)(hO.Fragment, {
-         children: null === (OO = (0, LO.z)()) || void 0 === OO ? void 0 : OO.content
-       })
-     }
- ... (260 more removed lines; see GitHub link above)
+     var kD = FD(7637),
+       sD = FD(5586),
+       UD = FD(1455),
+       xD = FD(9478),
+       dD = FD(5579),
+       uD = FD(5576),
+       pD = FD(9517),
+       zD = FD(9502);
+     async function jD(DD) {
+       const JD = await (0, xD.loadPageShaderPackCompiler)();
+       if (null === JD) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FD = await tD(DD, JD);
+       return "failed" === FD.kind ? FD : await (0, pD.saveShaderPack)(FD.stored, JD) ? ((0, uD.c)(), FD) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L292-L326` → after: `L29-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L29-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L29-L45) · [Before (L292-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L292-L326)

```diff
-     const QO = "clientGameHeldItemLabelChanged";
-     let hO = null;
- 
-     function VO() {
-       return (0, LO.f)() ? null : hO
-     }
- 
-     function tO(OO) {
-       return hO = OO, kO.l.Bh(QO), () => {
-         hO === OO && (hO = null, kO.l.Bh(QO))
-       }
-     }
-   },
-   65219: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => zO,
- ... (19 more removed lines; see GitHub link above)
+     async function tD(DD, JD) {
+       const FD = await async function(DD) {
+         let {
+           packId: JD,
+           sourceHash: FD
+         } = DD;
+         try {
+           const DD = await fetch(`${UD.clientSideServerUrls.s3Url}/${(0,kD.S)(JD,FD)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!DD.ok) return console.error(`Failed to download shader pack ${JD} (${DD.status})`), null;
+           const sD = await DD.json();
+           return "object" !== typeof sD || null === sD ? (console.error(`Shader pack ${JD}'s source isn't an object`), null) : sD
+         } catch (sD) {
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L328-L348` → after: `L47-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L47-L54) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L328-L348)

```diff
-       }
-     }
- 
-     function nO(OO, yO) {
-       return (0, LO.d)(OO.sliceEvent(yO), (() => OO.get(yO)))
-     }
-   },
-   65251: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => dO
-     });
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(41363),
-       nO = EO(1265);
- 
- ... (5 more removed lines; see GitHub link above)
+       }(DD);
+       if (null === FD) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: xD,
+         keepCircleShadows: uD
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L350-L352` → after: `L56-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L56-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L56-L73) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L350-L352)

```diff
-       return "OverHotbar" !== yO ? (0, nO.jsx)("div", {
-         className: LO()("ClientGameCentreSlot", yO, {
-           Hidden: EO
+       if (!(0, dD.g)(xD)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const jD = (0, sD.x)(FD.files);
+       if ("string" === typeof jD) return console.error(`A listed shader pack breaks the pack rules: ${jD}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const tD = await (0, zD.l)(JD, jD);
+       if (!1 === (null === tD || void 0 === tD ? void 0 : tD.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const eD = {
+         manifest: (0, kD.n)(DD, {
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L354-L361` → after: `L75-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L75-L81) · [Before (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L354-L361)

```diff
-         children: kO
-       }) : (0, nO.jsx)(zO.d, {
-         children: (0, nO.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, nO.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: kO
-           })
+         files: jD
+       };
+       return {
+         kind: "loaded",
+         stored: (0, pD.toStoredShaderPack)(eD, tD, {
+           packId: DD.packId,
+           sourceHash: DD.sourceHash
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L363` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L83) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L363)

```diff
-       })
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L366` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L86) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L366)

```diff
-   65227: (OO, yO, EO) => {
+   55391: (DD, JD, FD) => {
```

#### 11. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L368` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L88) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L368)

```diff
-       b: () => nO
+       followListingUpdates: () => yD
```

#### 12. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L370-L382` → after: `L90-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L90-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L90-L181) · [Before (L370-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L370-L382)

```diff
-     var kO = EO(2498),
-       LO = EO(65211),
-       zO = EO(1265);
- 
-     function nO(OO) {
-       let {
-         status: yO,
-         cards: EO
-       } = OO;
-       const nO = (0, kO.k)("localPlayerAlive");
-       return (0, LO.l)() ? null : (0, zO.jsxs)(zO.Fragment, {
-         children: [yO, nO && EO]
-       })
+     var kD = FD(132),
+       sD = FD(18),
+       UD = FD(1927),
+       xD = FD(1393),
+       dD = FD(9478),
+       uD = FD(5579),
+       pD = FD(5576),
+       zD = FD(43768),
+       jD = FD(9517),
+       tD = FD(5597);
+     const eD = ["apiVersion", "invalid", "errors"];
+     async function yD(DD, JD) {
+       const FD = await xD.userContextManager.getCurrentUserContext(),
+         yD = await UD.b.getShaderPackVersions(FD, [JD.packId]),
+         hD = function(DD, JD, FD) {
+           var kD;
+ ... (76 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L385` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L184) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L385)

```diff
-   65234: (OO, yO, EO) => {
+   9502: (DD, JD, FD) => {
```

#### 14. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L392-L658` → after: `L190-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L190-L196) · [Before (L392-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L392-L658)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
-       zO = EO.n(LO),
-       nO = EO(1674),
-       dO = EO(1431),
-       BO = EO(38415),
-       HO = EO(41397),
-       QO = EO(21),
-       hO = EO(1358),
-       VO = EO(1265);
-     const tO = 10;
- 
-     function gO(OO) {
-       let {
-         waiting: yO,
-         waitingFor: EO,
- ... (251 more removed lines; see GitHub link above)
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 15. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L662-L680` → after: `L200-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L200-L210) · [Before (L662-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L662-L680)

```diff
-       let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mO;
-       return null !== (yO = (0, pO.e)(EO, OO)) && void 0 !== yO ? yO : null
-     }
-     var sO = EO(45172),
-       oO = EO(2061),
-       iO = EO(4455);
-     var lO = EO(4038),
-       TO = EO(2436),
-       uO = EO(1571),
-       qO = EO(1409),
-       xO = EO(4374),
-       NO = EO(1265);
-     const IO = 1e4,
-       YO = 6e4;
-     let XO = null;
- 
- ... (3 more removed lines; see GitHub link above)
+       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
+         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
+       return kD ? {
+         forWarnings: kD,
+         errors: FD,
+         warnings: []
+       } : {
+         forWarnings: kD,
+         errors: DD.errors,
+         warnings: FD
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L683-L694` → after: `L213-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L213-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L213-L229) · [Before (L683-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L683-L694)

```diff
-     function CO(OO, yO, EO, LO) {
-       const {
-         t: zO
-       } = (0, GO.B)(), [dO, BO] = (0, kO.useState)(!1), [HO, QO] = (0, kO.useState)(!1), hO = LO && "open" === (null === OO || void 0 === OO ? void 0 : OO[0]) ? OO[1] : null, VO = LO && "pending" === (null === OO || void 0 === OO ? void 0 : OO[0]);
-       (0, kO.useEffect)((() => {
-         if (!LO) return;
-         yO.showAddMap(!0);
-         const OO = setInterval((() => {
-           yO.showAddMap(!0)
-         }), IO);
-         return () => {
-           clearInterval(OO), yO.showAddMap(!1)
+     function jD(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
+       return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
+     }
+     async function tD(DD, JD, FD, sD) {
+       if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
+       const UD = await
+       function(DD) {
+         return (0, dD.b)(DD, "validate the shader pack")
+       }(sD);
+       if (!UD) return null;
+       if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
+       const xD = await async function(DD) {
+         try {
+           return await DD.requestDevice()
+         } catch (JD) {
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L696-L729` → after: `L231-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L231-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L231-L253) · [Before (L696-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L696-L729)

```diff
-       }), [LO, yO]), (0, kO.useEffect)((() => {
-         if (!HO) return;
-         const OO = setTimeout((() => {
-           QO(!1)
-         }), sO.e);
-         return () => {
-           clearTimeout(OO)
-         }
-       }), [HO, OO]);
-       const tO = VO || void 0 !== OO && null !== OO && "open" !== OO[0];
-       (0, kO.useEffect)((() => {
-         tO && HO && QO(!1)
-       }), [tO, HO]), (0, kO.useEffect)((() => {
-         null === hO && BO(!1)
-       }), [hO]);
-       return {
- ... (18 more removed lines; see GitHub link above)
+       }(UD);
+       if (!xD) return null;
+       let uD = !1;
+       xD.lost.then((() => {
+         uD = !0
+       }));
+       try {
+         const FD = await Promise.all(JD.validationModules.map((JD => async function(DD, JD, FD) {
+           JD.pushErrorScope("validation");
+           const kD = JD.createShaderModule({
+               code: FD.code
+             }),
+             sD = JD.popErrorScope(),
+             {
+               messages: UD
+             } = await kD.getCompilationInfo(),
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L731-L752` → after: `L255-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L255-L261) · [Before (L731-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L731-L752)

```diff
-           const HO = function() {
-             var OO, yO;
-             const EO = null !== (OO = null === (yO = xO.premiumCurrencyWalletStore.getState().data) || void 0 === yO ? void 0 : yO.balance) && void 0 !== OO ? OO : null,
-               kO = aO();
-             if (null === EO || null === kO) return null;
-             return EO < kO ? "short" : "decline"
-           }();
-           (async function(OO, yO, EO) {
-             const kO = jO(OO);
-             return null === kO ? null : await (0, iO.l)(yO, EO, kO.price, `inGameItem:${OO}`) ? kO.price : null
-           })(nO.c, zO("mapPick:confirmTitle", {
-             map: LO
-           }), (0, NO.jsx)(PO, {
-             name: LO,
-             src: `/textures/games/${EO}/${dO}`
-           })).then((OO => {
- ... (6 more removed lines; see GitHub link above)
+           return xD
+         }(DD, xD, JD))));
+         return uD ? null : yD(DD, DD.fY(FD.flat()), JD)
+       } catch (pD) {
+         return console.error("Couldn't validate the shader pack on WebGPU.", pD), null
+       } finally {
+         xD.destroy()
```

#### 19. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L755-L987` → after: `L264-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L264-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L264-L275) · [Before (L755-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L755-L987)

```diff
- 
-     function PO(OO) {
-       let {
-         name: yO,
-         src: EO
-       } = OO;
-       const {
-         t: kO
-       } = (0, GO.B)();
-       return (0, NO.jsxs)("div", {
-         className: "MapAddConfirmCard",
-         children: [(0, NO.jsx)("img", {
-           alt: "",
-           src: EO
-         }), (0, NO.jsx)("div", {
-           className: "MapAddConfirmName",
- ... (217 more removed lines; see GitHub link above)
+     async function eD(DD, JD) {
+       var FD, kD;
+       let uD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JD.rY((0, UD.storedShaderPackFiles)(DD), (0, xD.shaderPackTextures)());
+       if (!(0, UD.shaderPackNeedsCheck)(DD, JD) || (0, UD.isOtherApiVersion)(DD) || null !== (FD = DD.validation) && void 0 !== FD && FD.failedInGame) return DD;
+       const pD = await tD(JD, uD(), (0, sD.shippedPresetOf)(DD), (0, dD.p)());
+       if (!pD) return DD;
+       const zD = !1 === (null === (kD = DD.validation) || void 0 === kD ? void 0 : kD.ok) && !DD.validation.fromRecheck,
+         jD = {
+           ...DD,
+           validation: zD ? pD : {
+             ...pD,
+             fromRecheck: !0
```

#### 20. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1009-L1329` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L278) · [Before (L1009-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1009-L1329)

```diff
-         return window.addEventListener("pointerdown", OO, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("pointerdown", OO, {
-             capture: !0
-           })
-         }
-       }), [Fy, pO]);
-       const fy = xO && !SO;
-       (0, kO.useEffect)((() => {
-         fy && (0, hO.c)()
-       }), [fy]);
-       const Gy = null !== (yO = null !== (EO = rO.pending) && void 0 !== EO ? EO : null === (LO = RO.find((OO => OO[6]))) || void 0 === LO ? void 0 : LO[0]) && void 0 !== yO ? yO : null,
-         Zy = null !== (VO = null === (gO = RO.find((OO => OO[0] === Gy))) || void 0 === gO ? void 0 : gO[1]) && void 0 !== VO ? VO : null;
-       return SO ? null : rO.hidden ? (0, NO.jsx)(dO.d, {
-         children: (0, NO.jsxs)(tO.b, {
- ... (305 more removed lines; see GitHub link above)
+       return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
```

#### 21. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1332-L1462` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L281-L289) · [Before (L1332-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1332-L1462)

```diff
-     function wO(OO) {
-       let {
-         playerId: yO,
-         name: EO,
-         mine: kO,
-         dead: zO,
-         values: nO,
-         lead: dO,
-         note: BO,
-         style: HO
-       } = OO;
-       return (0, VO.jsxs)("tr", {
-         className: LO()({
-           Mine: kO,
-           Dead: zO
-         }),
- ... (115 more removed lines; see GitHub link above)
+     function yD(DD, JD, FD) {
+       return {
+         headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
+         ok: 0 === JD.length,
+         errors: JD.slice(0, uD),
+         moreErrors: Math.max(0, JD.length - uD),
+         offInStrict: FD.offInStrict,
+         warnings: FD.warnings
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1465` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L292) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1465)

```diff
-   65211: (OO, yO, EO) => {
+   7637: (DD, JD, FD) => {
```

#### 23. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1468-L1469` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L304) · [Before (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1468-L1469)

```diff
-       g: () => bO,
-       h: () => wO,
+       f: () => GD,
```

#### 24. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1471-L1472` → after: `L306-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L306-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L306-L312) · [Before (L1471-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1471-L1472)

```diff
-       l: () => gO,
-       m: () => hO
+       k: () => eD,
+       m: () => SD,
+       n: () => yD,
+       q: () => qD,
+       t: () => uD,
+       w: () => sD,
+       z: () => nD
```

#### 25. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1474-L1481` → after: `L314-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L314-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L314-L332) · [Before (L1474-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1474-L1481)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
-       zO = EO.n(LO),
-       nO = EO(2498),
-       dO = EO(4028),
-       BO = EO(1431),
-       HO = EO(1409),
-       QO = EO(1265);
+     const kD = ["forest", "desert", "water", "night", "cave"];
+     const sD = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       UD = ["popular", "updated", "newest"],
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1483-L1485` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L334-L335) · [Before (L1483-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1483-L1485)

```diff
-     function hO() {
-       const OO = (0, nO.k)("hiddenPlayerNames");
-       return (0, kO.useCallback)((yO => "" === yO ? "" : (0, HO.h)(yO, OO)), [OO])
+     function pD(DD, JD) {
+       return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
```

#### 27. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1489-L1504` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L342-L344) · [Before (L1489-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1489-L1504)

```diff
-       var yO;
-       let {
-         playerId: EO
-       } = OO;
-       const kO = null === (yO = (0, nO.k)("players").byId[EO]) || void 0 === yO ? void 0 : yO.cosmetics;
-       return (0, QO.jsx)(dO.d, {
-         cosmetics: null !== kO && void 0 !== kO ? kO : {}
-       })
-     }
- 
-     function tO() {
-       return (0, nO.h)("players", (OO => OO.localId))
-     }
- 
-     function gO() {
-       return (0, nO.h)("connectedGame", (OO => OO.replay))
+       const JD = DD,
+         FD = null === JD || void 0 === JD ? void 0 : JD.files;
+       return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1507-L1528` → after: `L347-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L347-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L347-L354) · [Before (L1507-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1507-L1528)

```diff
-     function wO(OO) {
-       let {
-         icon: yO,
-         value: EO,
-         label: kO,
-         gold: LO = !1,
-         surface: nO
-       } = OO;
-       return (0, QO.jsxs)(BO.b, {
-         level: 2,
-         surface: nO,
-         className: "MatchStat",
-         children: [(0, QO.jsxs)("b", {
-           className: zO()("FullyFancyText", {
-             Gold: LO
-           }),
- ... (6 more removed lines; see GitHub link above)
+     function yD(DD, JD) {
+       return {
+         apiVersion: JD.apiVersion,
+         name: DD.name,
+         author: DD.ownerName,
+         description: DD.description || null,
+         keepCircleShadows: !0 === JD.keepCircleShadows
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1532-L1538` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L360) · [Before (L1532-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1532-L1538)

```diff
-       let {
-         children: yO
-       } = OO;
-       return (0, QO.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: yO
-       })
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
```

#### 30. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1540-L1546` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L362-L363) · [Before (L1540-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1540-L1546)

```diff
-   },
-   65273: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => zO
-     });
-     var kO = EO(58),
-       LO = EO(4114);
+     const BD = "Screenshot generation failed.",
+       LD = "Its screenshots couldn't be generated:";
```

#### 31. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1572-L1579` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L367) · [Before (L1572-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1572-L1579)

```diff
-       const LO = (0, kO.useRef)(performance.now()),
-         nO = (0, kO.useRef)(yO);
-       !yO && nO.current && (LO.current = performance.now()), nO.current = yO;
-       const dO = (0, kO.useRef)(null);
-       return OO && zO(OO.at, LO.current) && (dO.current = {
-         diedAt: LO.current,
-         wire: OO.wire
-       }), (null === (EO = dO.current) || void 0 === EO ? void 0 : EO.diedAt) === LO.current ? dO.current.wire : null
+       return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
```

#### 32. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1594` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L371) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1594)

```diff
-       (0, kO.e)(null === yO ? null : OO, yO, LO)
+       return `shaderPacks/${DD}/${JD}.json`
```

#### 33. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1607-L1701` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L375) · [Before (L1607-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1607-L1701)

```diff
-       const BO = (0, kO.useRef)(dO);
-       BO.current = dO, (0, kO.useLayoutEffect)((() => {
-         if (!OO) return;
-         const {
-           offsetVar: yO,
-           gapRem: kO,
-           find: dO,
-           watch: HO
-         } = EO, QO = OO => {
-           const EO = null === OO ? "" : `${OO}px`;
-           document.body.style.getPropertyValue(yO) !== EO && (document.body.style.setProperty(yO, EO), zO.l.Bh(LO.e))
-         }, hO = new ResizeObserver((() => {
-           tO()
-         }));
-         hO.observe(OO);
-         let VO = [];
- ... (79 more removed lines; see GitHub link above)
+       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
```

#### 34. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1714-L1716` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/139.js#L378-L379) · [Before (L1714-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/139.js#L1714-L1716)

```diff
-     function LO(OO, yO) {
-       const EO = OO.reduce(((OO, yO) => OO + yO[5]), 0);
-       return 0 === EO ? 0 === OO.length ? 0 : Math.round(100 / OO.length) : Math.round(OO[yO][5] / EO * 100)
+     function qD(DD, JD, FD, kD) {
+       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L2)

```diff
- export const ids = [87, 140];
+ export const ids = [140];
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L185` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L4-L42) · [Before (L4-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L4-L185)

```diff
-   41641: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => UO,
-       i: () => FO,
-       l: () => cO,
-       n: () => DO,
-       q: () => KO
-     });
-     var kO = EO(58),
-       LO = EO(74),
-       zO = EO(3875),
-       nO = EO(41233),
-       dO = EO(11716),
-       BO = EO(2436),
-       HO = EO(4652),
-       QO = EO(1527),
- ... (166 more removed lines; see GitHub link above)
+   7641: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => nD
+     });
+     var kD = FD(1952),
+       sD = FD(66),
+       UD = FD(1447),
+       xD = FD(1385),
+       dD = FD(1377),
+       uD = FD(2906),
+       pD = FD(1942),
+       zD = FD(1875),
+       jD = FD(1368),
+       tD = FD(1324),
+       eD = FD(1862),
+       yD = FD(6352),
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L634-L676` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L48-L50) · [Before (L634-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L634-L676)

```diff
-       } = (0, fO.B)(), yO = (0, RO.h)(), [EO, kO] = (0, LO.useState)((() => !FO.i.getItem(GO))), zO = (0, LO.useRef)(0);
-       if ((0, LO.useEffect)((() => {
-           if (!EO || yO) return;
-           FO.i.setItem(GO, !0);
-           const OO = performance.now(),
-             LO = setTimeout((() => {
-               kO(!1)
-             }), 9e3 - zO.current);
-           return () => {
-             clearTimeout(LO), zO.current += performance.now() - OO
-           }
-         }), [EO, yO]), !EO) return null;
-       const dO = [
-         ["Stick", OO("controls:touchCardMove")],
-         ["Swipe", OO("controls:touchCardLook")],
-         ["Hold", OO("controls:touchCardBreak")],
- ... (27 more removed lines; see GitHub link above)
+       } = (0, UD.I)(), FD = (0, pD.useNavigatePreserveSearch)(), nD = (0, kD.p)(), {
+         isUserContextUpdating: qD
+       } = (0, xD.b)(), ID = (0, uD.g)("studio"), cD = (0, dD.m)(), CD = (ZD = nD.pathname).startsWith(BD.u) ? null : ZD.startsWith(fD.docs) ? "docs" : ZD.startsWith(fD.leaderboard) ? "leaderboard" : "myGames";
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L678-L1403` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L52-L74) · [Before (L678-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L678-L1403)

```diff
-       const yO = null === (OO = document.querySelector(".JoystickZone")) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
-       return yO && yO.width > 0 ? yO : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
-     }
-     const sO = (0, LO.memo)((function() {
-         const {
-           t: OO
-         } = (0, fO.B)(), yO = (0, RO.h)();
-         (0, JO.c)();
-         const [EO, kO] = (0, LO.useState)((() => FO.i.getItem(GO) ? null : "move")), zO = (0, LO.useRef)({
-           step: EO,
-           covered: yO
-         });
-         zO.current = {
-           step: EO,
-           covered: yO
-         };
- ... (710 more removed lines; see GitHub link above)
+       const VD = null === (DD = (0, hD.g)()) || void 0 === DD ? void 0 : DD.pageNav,
+         bD = function(DD) {
+           return DD.startsWith(BD.u) ? {
+             title: "studio:backToStudio",
+             icon: "arrow-left",
+             to: fD.myGames
+           } : {
+             title: "studio:leaveStudio",
+             icon: "left-from-bracket",
+             to: "/"
+           }
+         }(nD.pathname);
+       return (0, sD.useEffect)((() => {
+         tD.d.close({
+           gameState: "studio"
+         })
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L1405-L1414` → after: `L76-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L76-L87) · [Before (L1405-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L1405-L1414)

```diff
-             className: nO()("HotBar", {
-               HoverDisabled: JO
-             }),
-             children: [zO && (0, QO.jsx)(ay, {
-               useFullInventory: EO,
-               inventoryOpen: VO,
-               bagHidden: wO
-             }), !zO && (0, QO.jsxs)(QO.Fragment, {
-               children: [(0, QO.jsx)("div", {
-                 className: "HotBarEndRoom"
+             className: "StudioTop",
+             children: [void 0 === VD && (0, LD.jsx)(jD.b, {
+               show: !0,
+               socialBarIsDocked: ID
+             }), (0, LD.jsxs)("nav", {
+               className: "StudioNav",
+               children: [(0, LD.jsx)(yD.d, {
+                 icon: bD.icon,
+                 onClick: () => {
+                   FD(bD.to)
+                 },
+                 children: JD(bD.title)
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L1416-L1448` → after: `L89-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L89-L94) · [Before (L1416-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L1416-L1448)

```diff
-                 className: "HotBarFiller"
-               })]
-             }), (0, QO.jsx)("div", {
-               className: "HotBarGameItemsContainer",
-               children: new Array(10).fill(0).map(((OO, yO) => (0, QO.jsx)(Ey, {
-                 idx: yO,
-                 draggedInfo: sO,
-                 specialItemInfo: oO,
-                 craftFlyHoldbackInfo: Hy(uO, yO),
-                 setHovered: iO(yO),
-                 pointerDown: lO(yO),
-                 pointerUp: TO(yO),
-                 variation: jO,
-                 isSelected: yO === fO,
-                 hotbarHighlighted: !0 === (null === kO || void 0 === kO ? void 0 : kO.includes(yO)),
-                 hoverDisabled: JO,
- ... (17 more removed lines; see GitHub link above)
+                 className: "StudioNavTabs",
+                 children: SD.map((DD => (0, LD.jsxs)(eD.X, {
+                   active: CD === DD.id,
+                   href: fD[DD.id],
+                   onClick: () => {
+                     FD(fD[DD.id])
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L1450-L1451` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L96-L99) · [Before (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L1450-L1451)

```diff
-                   children: (0, QO.jsx)(Wy, {})
-                 })]
+                   children: [(0, LD.jsx)(rD.e, {
+                     name: DD.icon
+                   }), !cD && JD(DD.title)]
+                 }, DD.id)))
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L1454-L2134` → after: `L102-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L102-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L102-L109) · [Before (L1454-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L1454-L2134)

```diff
-           }), (0, QO.jsx)(ny, {
-             slotIdx: fO
-           })]
-         })
-       })),
-       ay = (0, LO.memo)((function(OO) {
-         let {
-           useFullInventory: yO,
-           inventoryOpen: EO,
-           bagHidden: kO
-         } = OO;
-         const zO = (0, cO.g)("maxAuraLevel"),
-           dO = (0, LO.useRef)(null),
-           BO = (0, aO.d)(),
-           HO = (0, XO.b)() && !BO;
-         return function(OO, yO, EO) {
- ... (665 more removed lines; see GitHub link above)
+           }), (0, LD.jsxs)("main", {
+             className: "StudioBottom",
+             children: [qD && (0, LD.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, LD.jsx)(zD.c, {})
+             }), !qD && (0, LD.jsx)("div", {
+               className: "StudioContent",
+               children: (0, LD.jsx)(kD.g, {})
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L2136-L2266` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/140.js#L111-L112) · [Before (L2136-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/140.js#L2136-L2266)

```diff
-           })
-         })
-     }
-     const TE = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
-     var uE = EO(4041),
-       qE = EO(4050),
-       xE = EO(41350),
-       NE = EO(7286);
-     const IE = "AtFloatingSpot",
-       YE = "--floating-stick-size";
- 
-     function XE(OO, yO, EO, kO) {
-       OO.style.display = "";
-       const LO = OO.offsetWidth,
-         zO = OO.offsetHeight,
-         nO = Math.min(Math.max((yO.left + yO.right) / 2 - LO / 2, 8), window.innerWidth - 8 - LO);
- ... (115 more removed lines; see GitHub link above)
+           })]
+         }), void 0 !== VD && (0, LD.jsx)(VD, {})]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L114` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L4-L114)

```diff
-   41193: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => DO
-     });
-     var kO = EO(1431),
-       LO = EO(58),
-       zO = EO(74),
-       nO = EO(1358),
-       dO = EO(1230),
-       BO = EO.n(dO),
-       HO = EO(2158),
-       QO = EO(1674),
-       hO = EO(1443),
-       VO = EO(1787),
-       tO = EO(2070),
-       gO = EO(1784),
- ... (95 more removed lines; see GitHub link above)
+   7660: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L118-L147` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L8-L16) · [Before (L118-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L118-L147)

```diff
-     var kO = EO(2463),
-       LO = EO(4102),
-       zO = EO(41202),
-       nO = EO(41211);
-     const dO = {
-       kick: "lobbyManageEntry:kicked",
-       ban: "lobbyManageEntry:banned",
-       unban: "lobbyManageEntry:unbanned"
-     };
- 
-     function BO(OO, yO) {
-       return async () => function(OO, yO, EO) {
-         return null === yO ? {
-           message: {
-             key: "lobbyManageEntry:noAnswer"
-           },
- ... (14 more removed lines; see GitHub link above)
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1788),
+       xD = FD(1875),
+       dD = FD(4987),
+       uD = FD(791),
+       pD = FD(4928),
+       zD = FD(6306),
+       jD = FD(1349);
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L150-L177` → after: `L19-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L19-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L19-L116) · [Before (L150-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L150-L177)

```diff
-       return {
-         kind: "act",
-         icon: "gavel",
-         text: "lobbyManageEntry:ban",
-         destructive: !0,
-         confirm: "lobbyManageEntry:banConfirm",
-         analyticsClick: {
-           id: "lobby_manage.ban",
-           value: "profile_card"
-         },
-         run: BO({
-           type: "ban",
-           name: OO
-         }, (() => function(OO) {
-           return {
-             kind: "act",
- ... (12 more removed lines; see GitHub link above)
+       let {
+         game: JD
+       } = DD;
+       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kD = (0, pD.f)(JD, FD),
+         tD = (0, dD.e)(kD),
+         eD = void 0 !== tD.blurhash;
+       return (0, jD.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
+           loaderType: "Secondary"
+         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
+           className: sD()("SchematicImage", zD.i, {
+             SchematicImageFadeIn: tD.fadeIn && !eD
+           }),
+           style: (0, zD.h)(tD),
+ ... (82 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L179-L221` → after: `L118-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L118-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L118-L241) · [Before (L179-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L179-L221)

```diff
-         }(OO)))
-       }
-     }
- 
-     function QO(OO, yO) {
-       if (null === OO) return [];
-       const EO = [],
-         kO = function(OO, yO) {
-           var EO, kO;
-           return null !== (EO = null !== (kO = OO.here.find((OO => OO.name === yO))) && void 0 !== kO ? kO : OO.away.find((OO => OO.name === yO))) && void 0 !== EO ? EO : null
-         }(OO, yO);
-       var zO, dO;
-       null !== kO && void 0 !== kO && kO.can.kick && EO.push((zO = yO, dO = kO.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
- ... (27 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+ 
+     function cD() {
+       const {
+         t: DD
+       } = (0, pD.I)(), JD = (0, rD.useNavigatePreserveSearch)(), {
+         userContext: FD,
+         isUserContextUpdating: sD
+       } = (0, zD.b)(), {
+         isCreating: LD,
+         create: SD
+       } = (0, GD.l)(), [cD, CD] = (0, kD.useState)(null), [ZD, VD] = (0, kD.useState)(null), [bD, TD] = (0, kD.useState)(!1);
+       (0, kD.useEffect)((() => {
+         sD || (TD(!1), jD.b.getPublishedGamePreviews(FD, {
+ ... (108 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L224-L225` → after: `L244-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L244-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L244-L268) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L224-L225)

```diff
-       var yO;
-       return QO(null !== (yO = kO.e.get("lobbyManage")) && void 0 !== yO ? yO : null, OO)
+       let {
+         thumbnail: JD,
+         name: FD
+       } = DD;
+       return (0, sD.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, sD.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: JD
+         }), (0, sD.jsx)("span", {
+           className: "StudioTableGameName",
+           children: FD
+         })]
+       })
+     }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L228` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L271) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L228)

```diff
-   41202: (OO, yO, EO) => {
+   7663: (DD, JD, FD) => {
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L230-L231` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L273) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L230-L231)

```diff
-       b: () => QO,
-       f: () => BO
+       b: () => dD
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L233-L425` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L275-L276) · [Before (L233-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L233-L425)

```diff
-     var kO = EO(1787),
-       LO = EO(2463),
-       zO = EO(2436);
-     const nO = 1e4;
-     let dO = 0;
- 
-     function BO(OO) {
-       const yO = ++dO;
-       return new Promise((EO => {
-         const dO = yO => {
-             BO(), clearTimeout(HO), !1 === (null === yO || void 0 === yO ? void 0 : yO.ok) && (0, kO.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: OO.type
-             }), EO(yO)
-           },
-           BO = LO.e.subscribe("lobbyManage", (OO => {
- ... (177 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L427` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L278) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L427)

```diff
-       nO = EO(1265);
+       xD = FD(1349);
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L453-L685` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/141.js#L304) · [Before (L453-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/141.js#L453-L685)

```diff
-   41691: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => zO
-     });
-     var kO = EO(58),
-       LO = EO(4082);
- 
-     function zO() {
-       const OO = (0, LO.k)("lobbyLeaderboardInfo");
-       return (0, kO.useMemo)((() => function(OO) {
-         if (null === OO) return null;
-         const yO = Object.entries(OO),
-           EO = yO.filter((OO => {
-             let [, yO] = OO;
-             return void 0 !== yO
-           }));
- ... (217 more removed lines; see GitHub link above)
+   7651: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L4)

```diff
-   7401: (OO, yO, EO) => {
+   7660: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L6-L8)

```diff
-       b: () => VO,
-       e: () => hO,
-       f: () => tO
+       b: () => tD
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L8) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L10-L12)

```diff
-     var kO = EO(1431),
-       LO = (EO(7405), EO(1358)),
-       zO = EO(1230),
+     var kD = FD(1319),
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L14-L17` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L10-L16) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L14-L17)

```diff
-       dO = EO(1643),
-       BO = (EO(58), EO(6302)),
-       HO = EO(1674),
-       QO = EO(1265);
+       UD = FD(1788),
+       xD = FD(1875),
+       dD = FD(4987),
+       uD = FD(791),
+       pD = FD(4928),
+       zD = FD(6306),
+       jD = FD(1349);
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L21-L26` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L20) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L21-L26)

```diff
-         children: yO,
-         label: EO,
-         className: zO,
-         circleInfoText: BO,
-         disabled: hO,
-         onLabelClick: VO
+         game: JD
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L28-L40` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L22-L25) · [Before (L28-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L28-L40)

```diff
-       const {
-         t: tO
-       } = (0, LO.B)(), gO = (0, QO.jsxs)(kO.b, {
-         level: 2,
-         surface: "panel",
-         className: nO()("Label", {
-           ClickableLabel: void 0 !== VO
-         }),
-         onClick: VO,
-         children: [tO(EO), BO && (0, QO.jsx)(HO.c, {
-           name: "circle-info"
-         })]
-       });
+       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kD = (0, pD.f)(JD, FD),
+         tD = (0, dD.e)(kD),
+         eD = void 0 !== tD.blurhash;
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L42-L49` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L27-L32) · [Before (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L42-L49)

```diff
-         className: nO()("LabeledInput", {
-           [zO]: zO,
-           DisabledLabelInput: hO
-         }),
-         children: [BO && (0, QO.jsx)(dO.g, {
-           tooltipInner: (0, QO.jsx)("div", {
-             className: "LabeledInputTooltip",
-             children: tO(BO)
+         className: "SchematicImageContainer",
+         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
+           loaderType: "Secondary"
+         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
+           className: sD()("SchematicImage", zD.i, {
+             SchematicImageFadeIn: tD.fadeIn && !eD
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L173` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L34-L41) · [Before (L51-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L51-L173)

```diff
-           children: gO
-         }), !BO && gO, yO]
-       })
-     }
- 
-     function VO(OO) {
-       let {
-         checked: yO,
-         setChecked: EO,
-         disabled: LO = !1
-       } = OO;
-       return (0, QO.jsx)(kO.b, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
- ... (107 more removed lines; see GitHub link above)
+           style: (0, zD.h)(tD),
+           children: (0, jD.jsx)(zD.e, {
+             image: tD
+           })
+         }), tD.failed && (0, jD.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, jD.jsx)(UD.e, {
+             name: "face-dizzy"
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L254-L257` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L47-L49) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L254-L257)

```diff
-   7425: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => KO,
-       e: () => cO
+   9356: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => ND
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L259-L260` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L51-L53) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L259-L260)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
+     FD(7651);
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L279` → after: `L55-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L55-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L55-L95) · [Before (L262-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L262-L279)

```diff
-       nO = EO(74),
-       dO = EO(3798),
-       BO = EO(1358),
-       HO = EO(7401),
-       QO = EO(1674),
-       hO = EO(1637),
-       VO = EO(1768),
-       tO = EO(6556),
-       gO = EO(7431),
-       wO = EO(1265);
- 
-     function bO(OO) {
-       return (0, nO.createPortal)((0, wO.jsx)(hO.b, {
-         ...OO
-       }), document.body)
-     }
- ... (2 more removed lines; see GitHub link above)
+       xD = FD(414),
+       dD = FD(1299),
+       uD = FD(409),
+       pD = FD(1293),
+       zD = FD(1447),
+       jD = FD(1927),
+       tD = FD(6332),
+       eD = FD(1385),
+       yD = FD(7660),
+       hD = FD(4724),
+       rD = FD(1862),
+       GD = FD(6780),
+       BD = FD(7663),
+       LD = FD(1875),
+       SD = FD(1942),
+       fD = FD(6774),
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L283` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L99) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L283)

```diff
-         onScrolledToEnd: yO
+         position: JD
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L285-L294` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L101-L105) · [Before (L285-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L285-L294)

```diff
-       const EO = (0, kO.useRef)(null),
-         {
-           after: LO
-         } = (0, tO.f)(EO, "y");
-       return (0, kO.useEffect)((() => {
-         LO || null === yO || void 0 === yO || yO()
-       }), [LO, yO]), (0, wO.jsx)("div", {
-         ref: EO,
-         className: zO()("PublishingPolicyRows", {
-           PublishingPolicyRowsMoreBelow: LO
+       const FD = ID.c[JD];
+       return (0, CD.jsxs)("td", {
+         className: UD()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== FD,
+           [`StudioLeaderboardTopPosition${JD}`]: void 0 !== FD
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L296-L301` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L107-L111) · [Before (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L296-L301)

```diff
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         children: (0, wO.jsx)(gO.e, {
-           allowed: DO,
-           notAllowed: UO
-         })
+         children: [void 0 !== FD && (0, CD.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: FD,
+           alt: ""
+         }), JD]
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L307` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L117) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L307)

```diff
-         onAnswer: yO
+         discoverability: JD
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L355-L356` → after: `L120-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L120-L123) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L355-L356)

```diff
-         t: OO
-       } = (0, BO.B)(), [yO, EO] = (0, kO.useState)(!1);
+         playsPerDay: FD,
+         avgPlaytimeMinutes: sD,
+         retention: UD
+       } = null === JD ? KD : (0, tD.l)(JD);
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L358-L454` → after: `L125-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L125-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L125-L130) · [Before (L358-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L358-L454)

```diff
-         children: [(0, wO.jsxs)(VO.X, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             EO(!0)
-           },
-           children: [(0, wO.jsx)(QO.c, {
-             name: "shield-halved"
-           }), " ", OO("worldBuilder:publishingPolicy")]
-         }), yO && (0, wO.jsx)(bO, {
-           close: () => {
-             EO(!1)
-           },
-           body: (0, wO.jsx)(hO.g, {
-             className: "PublishingPolicyPopup",
-             title: "worldBuilder:publishingPolicy",
-             children: (0, wO.jsx)(RO, {})
- ... (81 more removed lines; see GitHub link above)
+         children: [(0, CD.jsx)("td", {
+           children: null !== FD ? (0, tD.e)(FD) : "-"
+         }), (0, CD.jsx)("td", {
+           children: null !== sD ? (0, tD.g)(sD) : "-"
+         }), (0, CD.jsx)("td", {
+           children: null !== UD ? (0, tD.i)(UD) : "-"
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L461-L464` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L137) · [Before (L461-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L461-L464)

```diff
-         label: yO,
-         caption: EO,
-         disabled: kO,
-         children: LO
+         discoverability: JD
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L466-L482` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L139-L141) · [Before (L466-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L466-L482)

```diff
-       return (0, cO.jsxs)("div", {
-         className: tO()("ManageField", {
-           ManageFieldDisabled: kO
-         }),
-         children: [(0, cO.jsxs)("div", {
-           className: "ManageFieldText",
-           children: [(0, cO.jsx)("div", {
-             className: "ManageFieldLabel",
-             children: yO
-           }), (0, cO.jsx)("div", {
-             className: "ManageFieldCaption",
-             children: EO
-           })]
-         }), (0, cO.jsx)("div", {
-           className: "ManageFieldControl",
-           children: LO
- ... (1 more removed lines; see GitHub link above)
+       return (0, CD.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === JD || void 0 === JD ? void 0 : JD.engagementScore) ? (0, uD.N)(Math.round(JD.engagementScore)) : "-"
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L486` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L145) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L486)

```diff
-     function ZO(OO) {
+     function ND() {
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L496-L689` → after: `L149-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L149-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L149-L159) · [Before (L496-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L496-L689)

```diff
-       } = (0, dO.B)(), HO = !zO, QO = {
-         tpRequests: {
-           isEnabled: () => !kO.disableTpRequests,
-           JF: OO => LO("disableTpRequests", !OO)
-         },
-         spawnProtection: {
-           isEnabled: () => !kO.disableSpawnProtection,
-           JF: OO => LO("disableSpawnProtection", !OO)
-         },
-         spawnReset: {
-           isEnabled: () => !!kO.enableSpawnReset,
-           JF: OO => LO("enableSpawnReset", OO)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!kO.enableSmpMarketplace,
-           JF: OO => LO("enableSmpMarketplace", OO)
- ... (178 more removed lines; see GitHub link above)
+       } = (0, zD.I)(), sD = (0, SD.useNavigatePreserveSearch)(), {
+         userContext: UD,
+         isUserContextUpdating: ID
+       } = (0, eD.b)(), KD = (0, nD.q)(), [ND, aD] = (0, fD.n)(), RD = (HD = ND.get(bD), ZD.some((DD => DD.scope === HD)) ? HD : iD);
+       var HD;
+       const oD = function(DD) {
+           return xD.V.includes(DD) ? DD : null
+         }(ND.get(TD)),
+         gD = (0, fD.g)(ND.get(fD.c)),
+         [vD, PD] = (0, kD.useState)(null),
+         [lD, OD] = (0, kD.useState)(!1);
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L691-L730` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L161-L163) · [Before (L691-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L691-L730)

```diff
-     function eO(OO, yO) {
-       const EO = document.createElement("canvas"),
-         {
-           width: kO,
-           height: LO
-         } = function(OO, yO) {
-           const EO = Math.min(1, YO / Math.max(OO, yO));
-           return {
-             width: Math.max(1, Math.round(OO * EO)),
-             height: Math.max(1, Math.round(yO * EO))
-           }
-         }(OO.naturalWidth, OO.naturalHeight);
-       EO.width = kO, EO.height = LO;
-       const zO = EO.getContext("2d");
-       if (!zO) throw new Error(`No 2d context for a ${kO}x${LO} canvas`);
-       zO.imageSmoothingQuality = "high", zO.drawImage(OO, 0, 0, kO, LO);
- ... (24 more removed lines; see GitHub link above)
+       function QD(DD) {
+         aD((JD => {
+           (0, fD.j)(JD, bD, DD.scope === iD ? null : DD.scope), (0, fD.j)(JD, TD, DD.category), (0, fD.l)(JD, DD.page)
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L745-L797` → after: `L166-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L166-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L166-L214) · [Before (L745-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L745-L797)

```diff
-     }
- 
-     function MO(OO) {
-       var yO;
-       let {
-         schematicId: EO,
-         hasReadUploadPolicy: LO,
-         onPolicyValidationError: BO,
-         onThumbnailReady: HO
-       } = OO;
-       const {
-         t: VO
-       } = (0, dO.B)(), [gO, wO] = (0, kO.useState)(null), [bO, DO] = (0, kO.useState)(""), [UO, RO] = (0, kO.useState)(""), [KO, FO] = (0, kO.useState)(!0), [fO, GO] = (0, kO.useState)(!1), ZO = (0, kO.useRef)(!1), [vO, JO] = (0, kO.useState)(null), [pO, mO] = (0, kO.useState)(!1 … [truncated]
-         getRootProps: uO,
-         getInputProps: qO,
-         isDragActive: YO
- ... (37 more removed lines; see GitHub link above)
+       const XD = !ID && UD.playerHasRank("developer"),
+         wD = XD && "allGames" === RD,
+         WD = XD && "dormantGames" === RD;
+       (0, kD.useEffect)((() => {
+         if (ID) return;
+         let DD = !1;
+         return PD(null), OD(!1), jD.b.getPublishedGamePreviews(UD, {
+           searchQuery: null,
+           pageNumber: gD,
+           pageSize: VD,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== oD ? [oD] : [],
+           upAndComing: !1,
+ ... (33 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L799-L800` → after: `L216-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L216-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L216-L227) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L799-L800)

```diff
-                 key: "thumbnail:failedToUploadImage",
-                 reportCode: "thumbnail_process"
+                 key: JD.schematicId,
+                 position: uD,
+                 thumbnail: (0, CD.jsx)(yD.b, {
+                   game: JD
+                 }),
+                 name: JD.name,
+                 owner: DD.owner,
+                 category: JD.gameCategory,
+                 ccu: JD.ccu,
+                 favourites: JD.favourites,
+                 discoverability: (0, tD.n)(JD) ? JD : null,
+                 url: (0, cD.s)((0, dD.b)(JD.schematicId))
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L893-L1148` → after: `L230-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L230-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L230-L250) · [Before (L893-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L893-L1148)

```diff
-           }), VO("thumbnail:setAsThumbnailOnceApproved")]
-         }), pO && (0, cO.jsx)("div", {
-           className: "ThumbnailUploadWarning",
-           children: VO("thumbnail:heavyCompressionWarning")
-         }), vO && (0, cO.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: vO
-         }), (0, cO.jsx)(zO.j, {
-           disabled: fO,
-           className: "ThumbnailUploadButton",
-           onClick: async () => {
-             if (sO(!0), !ZO.current && gO && MO && LO) {
-               ZO.current = !0, GO(!0), JO(null);
-               try {
-                 await HO(gO.base64Jpg, eO, KO ? EO : null)
-               } catch (OO) {
- ... (240 more removed lines; see GitHub link above)
+             const pD = DD.gameNameWithVariation,
+               zD = (0, dD.e)(pD, !0);
+             return {
+               key: pD,
+               position: uD,
+               thumbnail: (0, CD.jsx)(qD.e, {
+                 game: pD
+               }),
+               name: (0, cD.o)(pD, sD),
+               owner: null,
+               category: (0, cD.h)(pD),
+               ccu: (0, nD.e)(pD, JD),
+               favourites: null,
+               discoverability: null !== (xD = FD[zD]) && void 0 !== xD ? xD : null,
+               url: (0, cD.s)(zD)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1150` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L252) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1150)

```diff
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         className: "StudioPage StudioLeaderboard",
```

#### 27. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1152-L1185` → after: `L254-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L254-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L254-L258) · [Before (L1152-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1152-L1185)

```diff
-           className: "ThumbnailRejectionNoticeTitle",
-           children: LO("thumbnail:rejectedByModerators")
-         }), yO.map((OO => (0, cO.jsx)(dy, {
-           rejected: OO
-         }, OO.thumbnail.id))), (0, cO.jsx)(zO.j, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: kO,
-           disabled: EO,
-           children: EO ? (0, cO.jsx)(BO.d, {}) : LO("thumbnail:gotIt")
-         })]
-       })
-     }
- 
-     function dy(OO) {
-       var yO;
-       let {
- ... (18 more removed lines; see GitHub link above)
+           className: "StudioPageHeader",
+           children: (0, CD.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: FD("studio:leaderboard")
+           })
```

#### 28. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1187-L1190` → after: `L260-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L260-L264) · [Before (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1187-L1190)

```diff
-           className: "RejectedThumbnailDetails",
-           children: [(0, cO.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: EO.name
+           className: "StudioLeaderboardBanner",
+           children: [!WD && (0, CD.jsx)("div", {
+             children: FD("studio:leaderboardBanner")
+           }), WD && (0, CD.jsx)("div", {
+             children: FD("studio:leaderboardDormantBanner")
```

#### 29. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1192-L1198` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L266-L267) · [Before (L1192-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1192-L1198)

```diff
-             children: null !== kO.gameName ? LO("thumbnail:rejectedGameAndDate", {
-               game: kO.gameName,
-               date: nO
-             }) : nO
-           }), null !== kO.reason && (0, cO.jsx)("div", {
-             children: LO("creatorModeration:moderatorNote", {
-               reason: kO.reason
+             children: FD("studio:leaderboardMetricsBanner", {
+               days: mD
```

#### 30. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1212-L1495` → after: `L270-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L270-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L270-L282) · [Before (L1212-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1212-L1495)

```diff
-         })]
-       })
-     }
-     var By = EO(1363);
- 
-     function Hy(OO) {
-       return null !== OO.preview ? OO.preview : OO.approved ? `${By.clientSideServerUrls.s3Url}/${(0,JO.f)(OO.id)}` : null
-     }
- 
-     function Qy(OO) {
-       return null !== OO.pendingKey ? {
-         pendingKey: OO.pendingKey
-       } : {
-         thumbnailId: OO.id
-       }
-     }
- ... (268 more removed lines; see GitHub link above)
+         }), XD && (0, CD.jsx)("div", {
+           className: "StudioLeaderboardScopes",
+           children: ZD.map((DD => (0, CD.jsx)(rD.X, {
+             active: RD === DD.scope,
+             onClick: () => {
+               QD({
+                 scope: DD.scope,
+                 category: oD,
+                 page: 1
+               })
+             },
+             children: FD(DD.title)
+           }, DD.scope)))
```

#### 31. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1497-L1503` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L284-L286) · [Before (L1497-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1497-L1503)

```diff
-           className: "TexturePackList",
-           children: [(0, cO.jsx)(KO.b, {
-             level: 3,
-             className: tO()("TexturePack", {
-               Selected: null === BO && !VO,
-               Disabled: !bO
-             }),
+           className: "StudioLeaderboardCategories",
+           children: [(0, CD.jsx)(rD.X, {
+             active: null === oD,
```

#### 32. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1505` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L288-L292) · [Before (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1505)

```diff
-               bO && (HO(null), EO(null), hO(null))
+               QD({
+                 scope: RD,
+                 category: null,
+                 page: 1
+               })
```

#### 33. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1507-L1515` → after: `L294-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L294-L304) · [Before (L1507-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1507-L1515)

```diff
-             children: (0, cO.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
-             })
-           }), Object.values(Vy.n).map((OO => (0, cO.jsx)(gy.f, {
-             id: OO,
-             isSelected: OO === BO,
-             setSelected: UO,
-             disabled: !bO
+             children: FD("studio:leaderboardAllCategories")
+           }), xD.V.map((DD => (0, CD.jsx)(rD.X, {
+             active: oD === DD,
+             onClick: () => {
+               QD({
+                 scope: RD,
+                 category: DD,
+                 page: 1
+               })
+             },
+             children: (0, xD.fb)(DD)
```

#### 34. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1517-L1555` → after: `L306-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L306-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L306-L316) · [Before (L1517-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1517-L1555)

```diff
-         }), BO === Vy.n.CUSTOM && (0, cO.jsx)(wy.e, {
-           folderName: QO,
-           onTexturePackUpdated: UO,
-           disabled: !bO,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
-       })
-     }
-     var Dy = EO(7511);
- 
-     function Uy(OO) {
-       var yO;
-       let {
-         gameCategory: EO,
-         setGameCategory: kO,
- ... (23 more removed lines; see GitHub link above)
+         }), FJ && (0, CD.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, CD.jsx)(LD.c, {})
+         }), lD && (0, CD.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FD("studio:failedToLoadLeaderboard")
+         }), kJ && (0, CD.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FD("studio:leaderboardEmpty")
+         }), !FJ && !lD && !kJ && (0, CD.jsx)("div", {
+           className: "StudioLeaderboardTableScroll AnimFadeIn",
```

#### 35. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1557-L1561` → after: `L318-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L318-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L318-L352) · [Before (L1557-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1557-L1561)

```diff
-             level: 2,
-             surface: "panel",
-             className: "GameCategoryOptions",
-             children: gO.R[nO].map((OO => (0, cO.jsx)(zO.X, {
-               active: OO === EO,
+             className: "StudioTable",
+             columns: [{
+               key: "position",
+               header: "#"
+             }, {
+               key: "game",
+               header: FD("general:game")
+             }, {
+               key: "owner",
+               header: FD("general:owner")
+             }, ...null === oD ? [{
+               key: "category",
+               header: FD("general:category")
+             }] : [], ...XD ? [{
+               key: "engagementScore",
+               header: "engagementScore"
+ ... (19 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1563` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L354) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1563)

```diff
-                 kO(OO)
+                 sD(DD.url)
```

#### 37. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1565-L1609` → after: `L356-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L356-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L356-L380) · [Before (L1565-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1565-L1609)

```diff
-               children: (0, gO.cb)(OO)
-             }, OO)))
-           })
-         })]
-       })
-     }
-     var Ry = EO(7425);
- 
-     function Ky(OO) {
-       let {
-         editor: yO,
-         onClose: EO
-       } = OO;
-       const {
-         t: kO
-       } = (0, dO.B)(), {
- ... (29 more removed lines; see GitHub link above)
+               children: [(0, CD.jsx)(ED, {
+                 position: DD.position
+               }), (0, CD.jsx)("td", {
+                 children: (0, CD.jsx)(qD.h, {
+                   thumbnail: DD.thumbnail,
+                   name: DD.name
+                 })
+               }), (0, CD.jsxs)("td", {
+                 className: "StudioLeaderboardOwner",
+                 children: [null === DD.owner && "-", null !== DD.owner && (0, CD.jsx)(hD.d, {
+                   playerSocialPreview: DD.owner,
+                   showLocation: !1,
+                   opensProfileCard: !1
+                 })]
+               }), null === oD && (0, CD.jsx)("td", {
+                 children: (0, xD.fb)(DD.category)
+ ... (9 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1644` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L408-L409) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1644)

```diff
-         editor: yO
+         thumbnail: JD,
+         name: FD
```

#### 39. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1646-L1679` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L411-L418) · [Before (L1646-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1646-L1679)

```diff
-       const {
-         t: EO
-       } = (0, dO.B)(), {
-         schematicData: kO,
-         formEnabled: LO,
-         hasUnsavedChanges: nO,
-         publishSuspendedUntil: hO
-       } = yO, VO = (0, TO.i)(), tO = !0 === kO.gamePublished ? hO : null, gO = LO && nO && null === tO;
-       return (0, cO.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== tO && (0, cO.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: VO(tO)
-         }), LO && nO && null === tO && (0, cO.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, cO.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       return (0, sD.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, sD.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: JD
+         }), (0, sD.jsx)("span", {
+           className: "StudioTableGameName",
+           children: FD
```

#### 40. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1686-L1690` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L425) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1686-L1690)

```diff
-         schematic: yO,
-         onSchematicUpdate: EO,
-         onClose: LO,
-         inSourceWorld: nO,
-         presetGameCategory: BO
+         game: JD
```

#### 41. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1692-L1726` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L427-L430) · [Before (L1692-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1692-L1726)

```diff
-       const {
-         t: HO
-       } = (0, dO.B)();
- 
-       function QO() {
-         null === LO || void 0 === LO || LO()
-       }
-       const hO = (0, Dy.b)(yO, {
-         onNavigateAway: QO,
-         inSourceWorld: nO,
-         presetGameCategory: BO
-       });
-       return (0, kO.useEffect)((() => {
-         null === EO || void 0 === EO || EO(hO.schematicData)
-       }), [hO.schematicData, EO]), (0, cO.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
- ... (19 more removed lines; see GitHub link above)
+       return (0, sD.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, kD.n)(JD),
+         alt: ""
```

#### 42. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1729-L1749` → after: `L433-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L433-L441) · [Before (L1729-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1729-L1749)

```diff
- 
-     function fy(OO) {
-       let {
-         schematic: yO,
-         onSchematicUpdate: EO,
-         onClose: kO,
-         inSourceWorld: zO,
-         presetGameCategory: nO
-       } = OO;
-       LO.NotificationProvider.showCustomPopup({
-         body: OO => (0, cO.jsx)(Fy, {
-           schematic: yO,
-           onSchematicUpdate: EO,
-           onClose: OO,
-           inSourceWorld: zO,
-           presetGameCategory: nO
- ... (5 more removed lines; see GitHub link above)
+   },
+   9175: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD
+     });
+     const kD = {
+       1: FD(9184),
+       2: FD(9192),
+       3: FD(9201)
```

#### 43. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1752` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L444) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1752)

```diff
-   7420: (OO, yO, EO) => {
+   7663: (DD, JD, FD) => {
```

#### 44. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1756-L1758` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L448-L449) · [Before (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1756-L1758)

```diff
-     var kO = EO(58),
-       LO = EO(74),
-       zO = EO(1230),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 45. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1760-L1768` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L451) · [Before (L1760-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1760-L1768)

```diff
-       dO = EO(1358),
-       BO = EO(1674),
-       HO = EO(1768),
-       QO = EO(1643),
-       hO = EO(1772),
-       VO = EO(7425),
-       tO = EO(1637),
-       gO = EO(7434),
-       wO = EO(1265);
+       xD = FD(1349);
```

#### 46. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1772-L1774` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L455-L459) · [Before (L1772-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1772-L1774)

```diff
-         editor: yO,
-         className: EO,
-         publishRefusal: zO = null
+         columns: JD,
+         rows: FD,
+         getRowKey: sD,
+         renderRow: dD,
+         className: uD
```

#### 47. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1776-L1848` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L461-L467) · [Before (L1776-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1776-L1848)

```diff
-       const {
-         t: bO
-       } = (0, dO.B)(), {
-         schematicData: DO,
-         formEnabled: UO,
-         publishFormEnabled: RO,
-         publishSuspendedUntil: KO
-       } = yO, cO = !UO || !RO, FO = (0, gO.i)(), [fO, GO] = (0, kO.useState)(!1), ZO = () => {
-         GO(!1)
-       };
-       return (0, wO.jsxs)("div", {
-         className: nO()("PublishButtonContainer", EO),
-         children: [yO.canEditSourceWorld && (0, wO.jsxs)(HO.d, {
-           onClick: yO.editSourceWorld,
-           disabled: !UO,
-           children: [(0, wO.jsx)(BO.c, {
- ... (57 more removed lines; see GitHub link above)
+       return (0, xD.jsxs)("table", {
+         className: UD()("Table", uD),
+         children: [(0, xD.jsx)("thead", {
+           children: (0, xD.jsx)("tr", {
+             children: JD.map((DD => (0, xD.jsx)("th", {
+               children: DD.header
+             }, DD.key)))
```

#### 48. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1850` → after: `L469-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L469-L473) · [Before (L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1850)

```diff
-         }), document.body)]
+         }), (0, xD.jsx)("tbody", {
+           children: FD.map(((DD, JD) => (0, xD.jsx)(kD.Fragment, {
+             children: dD(DD, JD)
+           }, sD(DD))))
+         })]
```

#### 49. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1854-L1878` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L477-L479) · [Before (L1854-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1854-L1878)

```diff
-   7461: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => nO,
-       e: () => zO
-     });
-     var kO = EO(1363),
-       LO = EO(1812);
-     async function zO(OO, yO) {
-       try {
-         return await LO.d.getGame(OO, yO, !0)
-       } catch (EO) {
-         if ((0, LO.g)(EO)) throw EO;
-         return console.error("Failed to get game, asking again", EO), await LO.d.getGame(OO, yO, !0)
-       }
-     }
-     async function nO(OO) {
- ... (9 more removed lines; see GitHub link above)
+   7651: () => {},
+   9184: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 50. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1880-L2111` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L481-L482) · [Before (L1880-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L1880-L2111)

```diff
-   7434: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => dO,
-       g: () => BO,
-       i: () => HO
-     });
-     var kO = EO(58),
-       LO = EO(1812),
-       zO = EO(1358),
-       nO = EO(1284);
- 
-     function dO() {
-       let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: yO
-       } = (0, nO.d)(), [EO, zO] = (0, kO.useState)((() => ({
- ... (216 more removed lines; see GitHub link above)
+   9192: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L2113` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/142.js#L484-L486) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/142.js#L2113)

```diff
-   7405: () => {}
+   9201: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L12` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L4-L5) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L4-L12)

```diff
-   37490: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => BO
-     });
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(58),
-       nO = EO(6556),
-       dO = EO(1265);
+   7736: (DD, JD, FD) => {
+     var kD = FD(7739);
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L14-L29` → after: `L7-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L7-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L7-L45) · [Before (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L14-L29)

```diff
-     function BO(OO) {
-       let {
-         locked: yO,
-         children: EO
-       } = OO;
-       const kO = (0, zO.useRef)(null),
-         BO = (0, nO.f)(kO, "y");
-       return (0, dO.jsx)("div", {
-         ref: kO,
-         className: LO()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: BO.before,
-           CreateCustomLobbyBodyMoreBelow: BO.after
-         }),
-         "data-pad-ignore": yO || void 0,
-         children: EO
-       })
+     function sD() {}
+ 
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
+ 
+       function JD() {
+         return DD
+       }
+       DD.isRequired = DD;
+       var FD = {
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L32` → after: `L48-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L48-L54) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L32)

```diff
-   41041: (OO, yO, EO) => {
+   7727: (DD, JD, FD) => {
+     DD.exports = FD(7736)()
+   },
+   7739: DD => {
+     DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   37982: (DD, JD, FD) => {
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L34` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L56) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L34)

```diff
-       showFirstWorldSetupV2Popup: () => bO
+       CreateCustomLobby: () => iD
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L36-L67` → after: `L58-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L58-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L58-L85) · [Before (L36-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L36-L67)

```diff
-     EO(7405), EO(37472);
-     var kO = EO(6594),
-       LO = EO(58),
-       zO = EO(2854),
-       nO = EO(1358),
-       dO = EO(1631),
-       BO = EO(37490),
-       HO = EO(7413),
-       QO = EO(1768),
-       hO = EO(1461),
-       VO = EO(2762),
-       tO = EO(37483),
-       gO = EO(6588),
-       wO = EO(1265);
- 
-     function bO(OO) {
- ... (16 more removed lines; see GitHub link above)
+     var kD = FD(1530),
+       sD = (FD(37986), FD(6837)),
+       UD = FD(66),
+       xD = FD(2204),
+       dD = FD(1319),
+       uD = FD.n(dD),
+       pD = FD(5051),
+       zD = FD(1393),
+       jD = FD(1455),
+       tD = FD(3095),
+       eD = FD(1862),
+       yD = FD(37991),
+       hD = FD(1447),
+       rD = FD(123),
+       GD = FD(1942),
+       BD = FD(18),
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L71` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L90) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L71)

```diff
-         flow: yO,
+         gameNameWithVariation: mD,
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L73-L76` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L92) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L73-L76)

```diff
-         onCreating: dO,
-         onCreated: bO,
-         onFailedClosed: DO,
-         join: UO
+         initialDefaultGamemode: ED
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L80-L90` → after: `L96-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L96-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L96-L175) · [Before (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L80-L90)

```diff
-       } = (0, nO.B)(), [KO, cO] = (0, LO.useState)(kO.t), [FO, fO] = (0, LO.useState)(!1), [GO, ZO] = (0, LO.useState)(""), vO = (0, VO.e)();
-       (0, LO.useEffect)((() => {
-         (0, gO.q)()
-       }), []);
-       const JO = OO => ({
-         isEnabled: () => KO.plugins[OO],
-         JF: yO => {
-           (0, gO.n)({
-             plugin: OO,
-             enabled: yO
-           }), cO({
+       } = (0, hD.I)(), MD = (0, GD.useNavigatePreserveSearch)(), [ND, aD] = (0, UD.useState)("Enter"), [RD, HD] = (0, UD.useState)(""), oD = UD.useRef(null), gD = null === (JD = nD.b[mD]) || void 0 === JD ? void 0 : JD.showWorldsInsteadOfCustomLobbies, vD = gD ? 1 : null === (FD  … [truncated]
+       ED || (ED = "classic_creative" === mD || "classic_creativeFlat" === mD ? "creative" : "classic" === mD ? "peaceful" : "survival");
+       const OD = {
+         baseOptions: {
+           gameNameWithVariation: gD ? "classic" : mD,
+           name: "",
+           visibility: "unlisted"
+         },
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === mD ? "flat" : "default",
+           schematicIdList: []
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L92-L94` → after: `L177-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L177-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L177-L215) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L92-L94)

```diff
-             plugins: {
-               ...KO.plugins,
-               [OO]: yO
+             baseOptions: {
+               ...JD.baseOptions,
+               name: DD
+             }
+           }))
+         })).catch((DD => {
+           console.error("Error getting new starter name:", DD)
+         }))
+       }), []), (0, UD.useEffect)((() => {
+         "customSchematic" === QD.mapOptions.mapType && null === wD && (0, zD.postJsonWithMetricsCookiesAndJsonResponse)(`${jD.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           retries: 0,
+           minTimeout: 3e3
+         }).then((DD => {
+           WD(DD)
+         }))
+       }), [QD.mapOptions.mapType, wD]);
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L97-L98` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L251) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L97-L98)

```diff
-         }
-       });
+         });
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L100` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L253-L256) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L100)

```diff
-         className: "CreateCustomLobby",
+         className: uD()("CreateCustomLobby", {
+           CreateCustomLobbySuccess: "Success" === ND,
+           AdvancedMode: PD
+         }),
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L102-L103` → after: `L258-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L258-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L258-L278) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L102-L103)

```diff
-           children: RO("homePage:myWorld")
-         }), (0, wO.jsx)(BO.b, {
+           children: YD(gD ? "homePage:createWorld" : "homePage:createCustomLobby")
+         }), "Success" === ND && (0, TD.jsxs)("div", {
+           className: "CreateCustomLobbySuccessOverlay",
+           children: [(0, TD.jsxs)("div", {
+             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
+             children: [(0, TD.jsx)(CD.e, {
+               name: "check"
+             }), (0, TD.jsx)(LD.c, {})]
+           }), (0, TD.jsx)("div", {
+             className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
+             children: (0, TD.jsx)(eD.q, {
+               padDefaultFocus: !0,
+               onClick: () => {
+                 (0, BD.m)("worldCreation"), MD((0, rD.c)(mD, QD.baseOptions.name))
+               },
+               children: YD("homePage:joinLobbyName", {
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L107-L108` → after: `L282-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L282-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L282-L307) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L107-L108)

```diff
-             children: [(0, wO.jsx)(tO.d, {
-               value: KO.defaultGamemode,
+             children: [!PD && UJ, PD && (0, TD.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, TD.jsx)("div", {
+                 className: "SectionTitle",
+                 children: YD("customLobby:generalOptions")
+               }), (0, TD.jsxs)(kD.e, {
+                 level: 2,
+                 className: "SectionBody",
+                 children: [UJ, (0, TD.jsx)(fD.g, {
+                   label: "customLobby:visibility",
+                   circleInfoText: YD("customLobby:visibilityDescription"),
+                   disabled: "Enter" !== ND,
+                   children: (0, TD.jsx)(pD.e, {
+                     options: sD.r.map((DD => ({
+                       value: DD,
+                       label: sD.d[DD]
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L110-L115` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L309) · [Before (L110-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L110-L115)

```diff
-                 (0, kO.u)(OO) && OO !== KO.defaultGamemode && ((0, gO.n)({
-                   defaultGamemode: OO
-                 }), cO({
-                   ...KO,
-                   defaultGamemode: OO
-                 }))
+                 JJ("defaultGamemode", DD)
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L117` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L311) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L117)

```diff
-               showAll: !1,
+               showAll: PD,
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L119-L121` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L313-L315) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L119-L121)

```diff
-             }), (0, wO.jsx)(tO.h, {
-               mapTypes: kO.i,
-               value: KO.mapType,
+             }), (gD || !(0, SD.B)(vD) && vD > 0) && (0, TD.jsx)(ZD.f, {
+               mapTypes: gD ? sD.G : sD.n,
+               value: QD.mapOptions.mapType,
```

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L123` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L317) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L123)

```diff
-                 (0, kO.w)(OO) && OO !== KO.mapType && ((0, gO.n)({
+                 const JD = {
```

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L125-L136` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L319-L320) · [Before (L125-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L125-L136)

```diff
-                 }), cO({
-                   ...KO,
-                   mapType: OO
-                 }))
-               },
-               showAll: !1,
-               disabled: FO
-             }), (0, wO.jsx)(HO.b, {
-               callbacks: {
-                 dayNight: JO("dayNight"),
-                 fallDamage: JO("fallDamage"),
-                 survivalGuns: JO("survivalGuns")
+                 };
+                 "customSchematic" !== DD && (JD.schematicIdList = []), FJ(JD)
```

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L139` → after: `L324-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L324-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L324-L497) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L139)

```diff
-               advancedMode: !1
+               children: "customSchematic" === QD.mapOptions.mapType && (0, TD.jsxs)(TD.Fragment, {
+                 children: [(0, TD.jsxs)("div", {
+                   className: "SchematicListTitle AnimFadeIn",
+                   children: [gD && YD("customLobby:selectWorldSchematic"), !gD && YD("customLobby:selectCustomLobbySchematics", {
+                     schematicLimit: vD
+                   })]
+                 }), (0, TD.jsx)("div", {
+                   className: uD()("SchematicListContainer AnimFadeIn", {
+                     SchematicListContainerDisabled: "Enter" !== ND
+                   }),
+                   children: (0, TD.jsx)(yD.b, {
+                     loading: null === wD,
+                     schematics: null !== wD && void 0 !== wD ? wD : [],
+                     onSchematicPicked: function(DD) {
+                       const JD = QD.mapOptions.schematicIdList;
+                       if (JD.includes(DD.schematicId)) FJ({
+ ... (158 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L144` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L502) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L144)

```diff
-           children: [(0, wO.jsx)(QO.j, {
+           children: [(0, TD.jsx)(eD.q, {
```

#### 21. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L147` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L505) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L147)

```diff
-             loading: FO,
+             loading: "Enter" !== ND,
```

#### 22. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L149-L156` → after: `L507-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L507-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L507-L516) · [Before (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L149-L156)

```diff
-               yO.requested = !0, fO(!0), dO(!0), ZO(""), (0, gO.o)(KO), zO.b.createPersonalWorld(KO).then((OO => {
-                 dO(!1);
-                 const kO = bO(OO);
-                 !yO.closed && vO.current ? (EO(), UO(OO)) : kO || (0, gO.l)("hh")
-               }), (OO => {
-                 if (console.error("Failed to create personal world:", OO), dO(!1), yO.requested = !1, yO.closed || !vO.current) return (0, gO.l)("none"), void DO(OO);
-                 ZO(OO.message), fO(!1)
-               }))
+               !async function() {
+                 if ("Enter" === ND) {
+                   aD("Loading"), HD("");
+                   try {
+                     await tD.d.createCustomLobby(QD), aD("Success")
+                   } catch (DD) {
+                     HD(DD.message), console.error(DD.message), aD("Enter")
+                   }
+                 }
+               }()
```

#### 23. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L158` → after: `L518-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L518-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L518-L532) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L158)

```diff
-             children: RO("general:play")
+             children: YD("general:create")
+           }), gD && (0, TD.jsx)("div", {
+             className: "CreateCustomLobbyAdvancedToggle",
+             "data-pad-ignore": sJ || void 0,
+             children: (0, TD.jsx)(fD.g, {
+               label: "customLobby:showAdvancedOptions",
+               disabled: sJ,
+               onLabelClick: () => {
+                 lD(!PD)
+               },
+               children: (0, TD.jsx)(fD.c, {
+                 checked: PD,
+                 setChecked: lD
+               })
+             })
```

#### 24. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L167` → after: `L541-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L541-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L541-L686) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L167)

```diff
-   7413: (OO, yO, EO) => {
+   38004: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(6797),
+       dD = FD(1349);
+ 
+     function uD(DD) {
+       let {
+         locked: JD,
+         children: FD
+       } = DD;
+       const kD = (0, UD.useRef)(null),
+ ... (130 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L171` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L690) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L171)

```diff
-     var kO = EO(1230),
+     var kD = FD(1319),
```

#### 26. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L173-L177` → after: `L692-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L692-L698) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L173-L177)

```diff
-       zO = EO(6594),
-       nO = EO(1358),
-       dO = EO(1431),
-       BO = EO(1265);
-     const HO = [...zO.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       UD = FD(1788),
+       xD = FD(1875),
+       dD = FD(4987),
+       uD = FD(791),
+       pD = FD(4928),
+       zD = FD(6306),
+       jD = FD(1349);
```

#### 27. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L185-L203` → after: `L757-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L757-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L757-L822) · [Before (L185-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L185-L203)

```diff
-       } = (0, nO.B)(), LO = (OO.advancedMode ? HO.map((yO => [yO, OO.callbacks[yO]])) : zO.k.map((yO => [yO, OO.callbacks[yO]]))).map((OO => {
-         let [EO, kO] = OO;
-         return (0, BO.jsx)(hO, {
-           plugin: EO,
-           callbacks: kO,
-           disabled: yO
-         }, EO)
-       }));
-       return EO ? (0, BO.jsx)("div", {
-         className: "PluginsGrid",
-         children: LO
-       }) : (0, BO.jsxs)("div", {
-         className: "BloxdForm",
-         children: [(0, BO.jsx)("div", {
-           className: "SectionTitle",
-           children: kO("worldBuilder:pluginsSection")
- ... (3 more removed lines; see GitHub link above)
+       } = (0, uD.I)(), [SD, fD] = (0, kD.useState)(!1), [nD, qD] = (0, kD.useState)(null), [ID, cD] = (0, kD.useState)(null), CD = (0, kD.useRef)(null);
+       async function ZD(DD) {
+         fD(!0);
+         try {
+           const JD = await (0, pD.k)(DD);
+           if ("customGame" === BD && (0, zD.k)(JD)) return void qD(LD(zD.d));
+           if (void 0 !== GD) {
+             const DD = JSON.stringify(JD).length / 1048576;
+             if (DD > GD) return void qD(LD("customTexturePack:packTooBig", {
+               size: DD.toFixed(1),
+               max: GD
+             }))
+           }
+           qD(null), cD(null), sD(JD), CD.current = JD,
+             function(DD, JD) {
+               const kD = DD.modelOverrides;
+ ... (50 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L211-L216` → after: `L887-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L887-L889) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L211-L216)

```diff
-         plugin: yO,
-         callbacks: {
-           isEnabled: EO,
-           JF: kO
-         },
-         disabled: zO
+         disabled: JD,
+         openFolderPicker: FD,
+         onFiles: xD
```

#### 29. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L220-L226` → after: `L893-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L893-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L893-L1006) · [Before (L220-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L220-L226)

```diff
-       } = (0, nO.B)(), QO = EO();
-       return (0, BO.jsxs)(dO.b, {
-         level: 2,
-         className: LO()("PluginCard", {
-           PluginCardEnabled: QO,
-           PluginCardDisabledForm: zO
-         }),
+       } = (0, UD.I)(), jD = (0, kD.useRef)(null);
+       return (0, uD.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, uD.jsx)("input", {
+           ref: jD,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(DD) {
+             const JD = Array.from(DD.target.files);
+             DD.target.value = "", xD(JD)
+           }
+         }), pD() && (0, uD.jsx)(sD.h, {
+           disabled: JD,
+           onClick: FD,
+ ... (98 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L230` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1015) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L230)

```diff
-           zO || kO(!QO)
+           jD || zD || xD(SD.current)
```

#### 31. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L233-L249` → after: `L1018-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1018-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1018-L1030) · [Before (L233-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L233-L249)

```diff
-           className: "PluginCardIcon",
-           children: (0, BO.jsx)("img", {
-             src: `/textures/games/classic/customGames/${yO}.png`,
-             alt: yO
-           })
-         }), (0, BO.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, BO.jsx)("div", {
-             className: "PluginCardTitle",
-             children: HO(VO[yO])
-           }), (0, BO.jsx)("div", {
-             className: "PluginCardDescription",
-             children: HO(tO[yO])
-           })]
-         }), (0, BO.jsx)("span", {
-           className: "PluginCardToggleLabel",
- ... (1 more removed lines; see GitHub link above)
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: BD ? `url(${BD})` : void 0
+           }
+         }), jD && (0, yD.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, yD.jsx)(pD.c, {})
+         }), !jD && eD && (0, yD.jsx)("div", {
+           className: "TexturePackName",
+           children: eD
+         }), !jD && rD && (0, yD.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: rD
```

#### 32. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L272` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1035) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L272)

```diff
-   37483: (OO, yO, EO) => {
+   7772: (DD, JD, FD) => {
```

#### 33. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L275` → after: `L1039-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1039-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1039-L1094) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L275)

```diff
-       h: () => hO
+       f: () => UD
+     });
+     var kD = FD(5579);
+     const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
+ 
+     function UD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kD = {};
+       for (const sD in FD) kD[sD] = `\0${sD}\0`;
+       return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
+     }
+ 
+     function xD(DD) {
+       return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
+     }
+ 
+ ... (40 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L277-L278` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1096-L1097) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L277-L278)

```diff
-     var kO = EO(1431),
-       LO = (EO(58), EO(1230)),
+     var kD = FD(1530),
+       sD = (FD(66), FD(1319)),
```

#### 35. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L280-L283` → after: `L1099-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1099-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1099-L1102) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L280-L283)

```diff
-       nO = EO(6594),
-       dO = EO(399),
-       BO = EO(1358),
-       HO = EO(1265);
+       xD = FD(6837),
+       dD = FD(414),
+       uD = FD(1447),
+       pD = FD(1349);
```

#### 36. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L294` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1113) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L294)

```diff
-       } = (0, BO.B)();
+       } = (0, uD.I)();
```

#### 37. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L302` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1121) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L302)

```diff
-         }), (0, HO.jsx)(kO.b, {
+         }), (0, pD.jsx)(kD.e, {
```

#### 38. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L305` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1124) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L305)

```diff
-           children: nO.D.map((OO => LO || (0, nO.u)(OO) ? (0, HO.jsx)("button", {
+           children: xD.D.map((DD => sD || (0, xD.z)(DD) ? (0, pD.jsx)("button", {
```

#### 39. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L315` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1134) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L315)

```diff
-               "--background-image": `url(${dO.t[OO]})`
+               "--background-image": `url(${dD.s[DD]})`
```

#### 40. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L334` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1153) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L334)

```diff
-       } = (0, BO.B)();
+       } = (0, uD.I)();
```

#### 41. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L342` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1161) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L342)

```diff
-         }), (0, HO.jsx)(kO.b, {
+         }), (0, pD.jsx)(kD.e, {
```

#### 42. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L345` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1164) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L345)

```diff
-           children: yO.map((OO => QO || (0, nO.w)(OO) ? (0, HO.jsx)("button", {
+           children: JD.map((DD => zD || (0, xD.A)(DD) ? (0, pD.jsx)("button", {
```

#### 43. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L355` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1174) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L355)

```diff
-               "--background-image": `url(${dO.k[OO]})`
+               "--background-image": `url(${dD.l[DD]})`
```

#### 44. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L363-L364` → after: `L1182-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1182-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/143.js#L1182-L1237) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/143.js#L363-L364)

```diff
-   7405: () => {},
-   37472: () => {}
+   7788: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       return xD(DD, JD)
+     }
+ 
+     function sD(DD, JD) {
+       return xD(UD(DD), UD(JD))
+     }
+ 
+     function UD(DD) {
+       var JD, FD, kD, sD, UD;
+       return {
+         textureOverrides: null !== (JD = DD.textureOverrides) && void 0 !== JD ? JD : {},
+         modelOverrides: null !== (FD = DD.modelOverrides) && void 0 !== FD ? FD : {},
+         skyBoxes: null !== (kD = DD.skyBoxes) && void 0 !== kD ? kD : {},
+         customCss: null !== (sD = DD.customCss) && void 0 !== sD ? sD : {
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L4)

```diff
-   37490: (OO, yO, EO) => {
+   7736: (DD, JD, FD) => {
+     var kD = FD(7739);
+ 
+     function sD() {}
+ 
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
+ 
+       function JD() {
+         return DD
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L6` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L56-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L6)

```diff
-       b: () => BO
+       b: () => tD,
+       d: () => yD
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L12` → after: `L59-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L59-L67) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L8-L12)

```diff
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(58),
-       nO = EO(6556),
-       dO = EO(1265);
+     var kD = FD(66),
+       sD = FD(1748),
+       UD = FD(1447),
+       xD = FD(1875),
+       dD = FD(6275),
+       uD = FD(7673),
+       pD = FD(1530),
+       zD = FD(1558),
+       jD = FD(1349);
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L16-L17` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L71-L75) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L16-L17)

```diff
-         locked: yO,
-         children: EO
+         loading: JD,
+         schematics: FD,
+         onSchematicPicked: kD,
+         selectedSchematicIdList: sD = [],
+         disableAutoExport: uD
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L19-L28` → after: `L77-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L77-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L77-L102) · [Before (L19-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L19-L28)

```diff
-       const kO = (0, zO.useRef)(null),
-         BO = (0, nO.f)(kO, "y");
-       return (0, dO.jsx)("div", {
-         ref: kO,
-         className: LO()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: BO.before,
-           CreateCustomLobbyBodyMoreBelow: BO.after
-         }),
-         "data-pad-ignore": yO || void 0,
-         children: EO
+       const {
+         t: pD
+       } = (0, UD.I)();
+       return (0, jD.jsxs)("div", {
+         className: "SchematicList",
+         children: [JD && (0, jD.jsx)(xD.c, {}), !JD && 0 === FD.length && (0, jD.jsx)("div", {
+           className: "NoSchematicsText",
+           children: pD("worldBuilder:noSavedSchematic")
+         }), !JD && FD.map((DD => (0, jD.jsx)(dD.h, {
+           source: {
+             type: "schematic",
+             schematic: DD
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L53-L57` → after: `L107-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L107-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L107-L158) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L53-L57)

```diff
-       const yO = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
+       let {
+         ownedSchematics: JD,
+         currentWorldSchematicId: FD,
+         onClose: sD
+       } = DD;
+       const {
+         t: xD
+       } = (0, UD.I)(), [dD, eD] = (0, kD.useState)(null);
+       return (0, jD.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === dD && (0, jD.jsxs)(jD.Fragment, {
+           children: [(0, jD.jsx)(zD.c, {
+             role: "heading",
+             "aria-level": 1,
+             children: xD("worldBuilder:schematicList")
+           }), (0, jD.jsxs)("div", {
+ ... (36 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L60-L62` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L161-L163) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L60-L62)

```diff
-           flow: yO,
-           close: EO,
-           ...OO
+           ownedSchematics: JD,
+           currentWorldSchematicId: FD,
+           onClose: DD
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L64-L74` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L165-L167) · [Before (L64-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L64-L74)

```diff
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           yO.requestClose("x")
-         },
-         dismiss: () => {
-           yO.requestClose("back")
-         },
-         onClose: () => {
-           yO.closed = !0, yO.requested || (0, wO.l)("none")
-         }
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: kD,
+         unlockPointerKey: "schematicListPopup"
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L80-L85` → after: `L187-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L187-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L187-L238) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L80-L85)

```diff
-         flow: yO,
-         close: EO,
-         onCreating: dO,
-         onCreated: DO,
-         onFailedClosed: UO,
-         join: RO
+         game: JD
+       } = DD;
+       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kD = (0, pD.f)(JD, FD),
+         tD = (0, dD.e)(kD),
+         eD = void 0 !== tD.blurhash;
+       return (0, jD.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
+           loaderType: "Secondary"
+         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
+           className: sD()("SchematicImage", zD.i, {
+             SchematicImageFadeIn: tD.fadeIn && !eD
+           }),
+           style: (0, zD.h)(tD),
+           children: (0, jD.jsx)(zD.e, {
+ ... (36 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L89-L106` → after: `L242-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L242-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L242-L253) · [Before (L89-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L89-L106)

```diff
-       } = (0, nO.B)(), [cO, FO] = (0, LO.useState)(kO.t), [fO, GO] = (0, LO.useState)(!1), [ZO, vO] = (0, LO.useState)(!1), [JO, pO] = (0, LO.useState)(""), mO = (0, LO.useRef)(performance.now()), jO = (0, tO.e)();
-       (0, LO.useEffect)((() => {
-         (0, wO.q)()
-       }), []);
-       const sO = () => (performance.now() - mO.current) / 1e3,
-         oO = OO => ({
-           isEnabled: () => cO.plugins[OO],
-           JF: yO => {
-             (0, wO.n)({
-               plugin: OO,
-               enabled: yO
-             }), FO({
-               ...cO,
-               plugins: {
-                 ...cO.plugins,
-                 [OO]: yO
- ... (2 more removed lines; see GitHub link above)
+       } = (0, uD.I)(), [SD, fD] = (0, kD.useState)(!1), [nD, qD] = (0, kD.useState)(null), [ID, cD] = (0, kD.useState)(null), CD = (0, kD.useRef)(null);
+       async function ZD(DD) {
+         fD(!0);
+         try {
+           const JD = await (0, pD.k)(DD);
+           if ("customGame" === BD && (0, zD.k)(JD)) return void qD(LD(zD.d));
+           if (void 0 !== GD) {
+             const DD = JSON.stringify(JD).length / 1048576;
+             if (DD > GD) return void qD(LD("customTexturePack:packTooBig", {
+               size: DD.toFixed(1),
+               max: GD
+             }))
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L108-L122` → after: `L255-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L255-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L255-L278) · [Before (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L108-L122)

```diff
-         }),
-         iO = OO => {
-           (0, wO.g)(OO, sO()), yO.requested = !0, vO(!0), dO(!0), pO(""), (0, wO.o)(cO), zO.b.createPersonalWorld(cO).then((OO => {
-             dO(!1);
-             const kO = DO(OO);
-             !yO.closed && jO.current ? (EO(), RO(OO)) : kO || (0, wO.l)("hh")
-           }), (OO => {
-             if (console.error("Failed to create personal world:", OO), dO(!1), yO.requested = !1, yO.closed || !jO.current) return (0, wO.l)("none"), void UO(OO);
-             pO(OO.message), vO(!1)
-           }))
-         };
-       (0, LO.useLayoutEffect)((() => {
-         yO.requestClose = OO => {
-           if (yO.requested || JO) return (0, wO.g)(OO, sO()), void EO();
-           iO(OO)
+           qD(null), cD(null), sD(JD), CD.current = JD,
+             function(DD, JD) {
+               const kD = DD.modelOverrides;
+               kD && Promise.all([FD.e(300), FD.e(299)]).then((() => FD(39096))).then((FD => {
+                 let {
+                   packDisplayName: sD,
+                   refusedPackModels: UD,
+                   packModelSummary: xD
+                 } = FD;
+                 const dD = sD(DD.metaData);
+                 JD(xD(dD, UD(dD, kD, !1)))
+               })).catch((DD => {
+                 console.error("Checking the texture pack's models failed:", DD)
+               }))
+             }(JD, (DD => {
+               CD.current === JD && cD(DD)
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L124-L125` → after: `L280-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L280-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L280-L292) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L124-L125)

```diff
-       }));
-       const lO = (0, wO.f)(cO, KO);
+       }
+       const {
+         getRootProps: VD,
+         getInputProps: bD,
+         isDragActive: TD,
+         open: iD
+       } = (0, xD.d)({
+         onDrop: ZD,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: rD
+       });
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L127-L129` → after: `L294-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L294-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L294-L308) · [Before (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L127-L129)

```diff
-         className: "CreateCustomLobby FirstWorldSetup",
-         children: [(0, bO.jsx)(VO.c, {
-           children: KO("homePage:myWorld")
+         className: "CustomTexturePackContainer",
+         children: [(0, hD.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [LD("settingsMenu:customTextureWarning"), ".", (0, hD.jsx)("br", {}), LD("settingsMenu:viewDocumentation"), ":", " ", (0, hD.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), nD && (0, hD.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [LD("general:error"), ": ", nD]
+         }), ID && (0, hD.jsx)("div", {
+           className: "CustomTextureError",
+           children: ID
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L131-L142` → after: `L310-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L310-L319) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L131-L142)

```diff
-           className: "FirstWorldSetupLead",
-           children: [(0, bO.jsx)("div", {
-             className: "FirstWorldSetupSummary",
-             children: lO
-           }), (0, bO.jsx)(hO.j, {
-             className: "FirstWorldSetupPlay",
-             padDefaultFocus: !0,
-             loading: ZO,
-             onClick: () => {
-               iO("play")
-             },
-             children: KO("general:play")
+           ...VD({
+             className: UD()("CustomTextureFolderUpload", {
+               ActiveDrag: TD,
+               Disabled: rD
+             })
+           }),
+           children: [(0, hD.jsx)("input", {
+             ...bD({
+               webkitdirectory: "true"
+             })
```

#### 15. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L144-L155` → after: `L321-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L321-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L321-L331) · [Before (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L144-L155)

```diff
-             className: "CreateCustomLobbyError AnimFadeInScaleUp",
-             children: JO
-           }), (0, bO.jsxs)("button", {
-             type: "button",
-             className: "FirstWorldSetupCustomise",
-             "aria-expanded": fO,
-             disabled: ZO,
-             onClick: () => {
-               fO || (0, wO.i)(), GO(!fO)
-             },
-             children: [KO("general:customize"), (0, bO.jsx)(HO.c, {
-               name: fO ? "caret-up" : "caret-down"
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, hD.jsx)(dD.c, {})
+           }), !SD && !TD && JD && (0, hD.jsxs)(hD.Fragment, {
+             children: [(0, hD.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, hD.jsx)(jD.e, {
+                 name: "folder-image"
+               })
+             }), (0, hD.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: JD
```

#### 16. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L157-L194` → after: `L333-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L333-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L333-L341) · [Before (L157-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L157-L194)

```diff
-           })]
-         }), fO && (0, bO.jsx)(BO.b, {
-           locked: ZO,
-           children: (0, bO.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, bO.jsx)(gO.d, {
-               value: cO.defaultGamemode,
-               onChange: OO => {
-                 (0, kO.u)(OO) && OO !== cO.defaultGamemode && ((0, wO.n)({
-                   defaultGamemode: OO
-                 }), FO({
-                   ...cO,
-                   defaultGamemode: OO
-                 }))
-               },
-               showAll: !1,
- ... (22 more removed lines; see GitHub link above)
+           }), !SD && (TD || !JD) && (0, hD.jsxs)(hD.Fragment, {
+             children: [(0, hD.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, hD.jsx)(jD.e, {
+                 name: "up-from-bracket"
+               })
+             }), (0, hD.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: LD((0, yD.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 17. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L196` → after: `L343-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L343-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L343-L349) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L196)

```diff
-           })
+           }), !SD && (0, hD.jsx)(yD.e, {
+             disabled: rD,
+             openFolderPicker: iD,
+             onFiles: DD => {
+               ZD(DD)
+             }
+           })]
```

#### 18. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L201` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L354) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L201)

```diff
-   7413: (OO, yO, EO) => {
+   7781: (DD, JD, FD) => {
```

#### 19. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L203` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L356-L357) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L203)

```diff
-       b: () => QO
+       e: () => zD,
+       f: () => pD
```

#### 20. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L205-L211` → after: `L359-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L359-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L359-L368) · [Before (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L205-L211)

```diff
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(6594),
-       nO = EO(1358),
-       dO = EO(1431),
-       BO = EO(1265);
-     const HO = [...zO.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1447),
+       xD = FD(105),
+       dD = FD(5864),
+       uD = FD(1349);
+ 
+     function pD() {
+       return !(0, xD.isMobile)()
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L214` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L371) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L214)

```diff
-       const {
+       let {
```

#### 22. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L216-L217` → after: `L373-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L373-L376) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L216-L217)

```diff
-         hideWrapper: EO
-       } = OO, {
+         openFolderPicker: FD,
+         onFiles: xD
+       } = DD;
+       const {
```

#### 23. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L219-L238` → after: `L378-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L378-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L378-L400) · [Before (L219-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L219-L238)

```diff
-       } = (0, nO.B)(), LO = (OO.advancedMode ? HO.map((yO => [yO, OO.callbacks[yO]])) : zO.k.map((yO => [yO, OO.callbacks[yO]]))).map((OO => {
-         let [EO, kO] = OO;
-         return (0, BO.jsx)(hO, {
-           plugin: EO,
-           callbacks: kO,
-           disabled: yO
-         }, EO)
-       }));
-       return EO ? (0, BO.jsx)("div", {
-         className: "PluginsGrid",
-         children: LO
-       }) : (0, BO.jsxs)("div", {
-         className: "BloxdForm",
-         children: [(0, BO.jsx)("div", {
-           className: "SectionTitle",
-           children: kO("worldBuilder:pluginsSection")
- ... (4 more removed lines; see GitHub link above)
+       } = (0, UD.I)(), jD = (0, kD.useRef)(null);
+       return (0, uD.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, uD.jsx)("input", {
+           ref: jD,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(DD) {
+             const JD = Array.from(DD.target.files);
+             DD.target.value = "", xD(JD)
+           }
+         }), pD() && (0, uD.jsx)(sD.h, {
+           disabled: JD,
+           onClick: FD,
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L245-L250` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L477-L480) · [Before (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L245-L250)

```diff
-         plugin: yO,
-         callbacks: {
-           isEnabled: EO,
-           JF: kO
-         },
-         disabled: zO
+         id: JD,
+         isSelected: FD,
+         setSelected: xD,
+         disabled: zD = !1
```

#### 25. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L252-L260` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L482-L491) · [Before (L252-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L252-L260)

```diff
-       const {
-         t: HO
-       } = (0, nO.B)(), QO = EO();
-       return (0, BO.jsxs)(dO.b, {
-         level: 2,
-         className: LO()("PluginCard", {
-           PluginCardEnabled: QO,
-           PluginCardDisabledForm: zO
-         }),
+       const [jD, tD] = (0, UD.useState)(!0), [eD, hD] = (0, UD.useState)(""), [rD, GD] = (0, UD.useState)(""), [BD, LD] = (0, UD.useState)(""), SD = (0, UD.useRef)({});
+       return (0, UD.useEffect)((() => {
+         (0, kD.j)(JD).then((DD => {
+           var JD;
+           DD && (SD.current = DD, tD(!1), hD(SD.current.metaData.name), GD(SD.current.metaData.author), LD(null !== (JD = SD.current.metaData.previewImage) && void 0 !== JD ? JD : ""))
+         })).catch((DD => {
+           console.warn(`Failed to fetch texture pack ${JD}`, DD)
+         }))
+       }), [JD]), (0, yD.jsxs)(uD.e, {
+         level: 3,
```

#### 26. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L264` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L500) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L264)

```diff
-           zO || kO(!QO)
+           jD || zD || xD(SD.current)
```

#### 27. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L267-L283` → after: `L503-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L503-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L503-L515) · [Before (L267-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L267-L283)

```diff
-           className: "PluginCardIcon",
-           children: (0, BO.jsx)("img", {
-             src: `/textures/games/classic/customGames/${yO}.png`,
-             alt: yO
-           })
-         }), (0, BO.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, BO.jsx)("div", {
-             className: "PluginCardTitle",
-             children: HO(VO[yO])
-           }), (0, BO.jsx)("div", {
-             className: "PluginCardDescription",
-             children: HO(tO[yO])
-           })]
-         }), (0, BO.jsx)("span", {
-           className: "PluginCardToggleLabel",
- ... (1 more removed lines; see GitHub link above)
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: BD ? `url(${BD})` : void 0
+           }
+         }), jD && (0, yD.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, yD.jsx)(pD.c, {})
+         }), !jD && eD && (0, yD.jsx)("div", {
+           className: "TexturePackName",
+           children: eD
+         }), !jD && rD && (0, yD.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: rD
```

#### 28. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L306` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L520) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L306)

```diff
-   37483: (OO, yO, EO) => {
+   7772: (DD, JD, FD) => {
```

#### 29. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L309` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L524) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L309)

```diff
-       h: () => hO
+       f: () => UD
```

#### 30. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L311-L312` → after: `L526-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L526-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L526-L586) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L311-L312)

```diff
-     var kO = EO(1431),
-       LO = (EO(58), EO(1230)),
+     var kD = FD(5579);
+     const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
+ 
+     function UD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kD = {};
+       for (const sD in FD) kD[sD] = `\0${sD}\0`;
+       return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
+     }
+ 
+     function xD(DD) {
+       return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
+     }
+ 
+     function dD(DD) {
+       const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
+ ... (45 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L314-L317` → after: `L588-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L588-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L588-L596) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L314-L317)

```diff
-       nO = EO(6594),
-       dO = EO(399),
-       BO = EO(1358),
-       HO = EO(1265);
+       jD = FD(66),
+       tD = FD(1748),
+       eD = FD(1862),
+       yD = FD(424),
+       hD = FD(1447),
+       rD = FD(1788),
+       GD = FD(1530),
+       BD = FD(1558),
+       LD = FD(1349);
```

#### 32. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L321-L324` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L600) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L321-L324)

```diff
-         value: yO,
-         onChange: EO,
-         showAll: LO,
-         disabled: QO = !1
+         onFilePicked: JD
```

#### 33. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L328` → after: `L604-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L604-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L604-L613) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L328)

```diff
-       } = (0, BO.B)();
+       } = (0, hD.I)(), [kD, sD] = (0, jD.useState)(null), {
+         getRootProps: UD,
+         getInputProps: xD,
+         isDragActive: dD
+       } = (0, uD.d)({
+         onDrop: DD => {
+           DD.length > 0 && sD(DD[0])
+         },
+         useFsAccessApi: !1
+       }), pD = kD && kD.size > 1024 * yD.gd;
```

#### 34. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L330-L346` → after: `L615-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L615-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L615-L772) · [Before (L330-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L330-L346)

```diff
-         className: zO()("BloxdForm GamemodeForm", {
-           BasicOptions: !LO
-         }),
-         children: [(0, HO.jsx)("div", {
-           className: "SectionTitle",
-           children: hO("classic:defaultGamemode")
-         }), (0, HO.jsx)(kO.b, {
-           level: 2,
-           className: "SectionBody",
-           children: nO.D.map((OO => LO || (0, nO.u)(OO) ? (0, HO.jsx)("button", {
-             type: "button",
-             className: zO()("WorldGamemode", {
-               Selected: yO === OO
-             }),
-             disabled: QO,
-             onClick: () => {
- ... (1 more removed lines; see GitHub link above)
+         className: "SchematicUploadContainer",
+         children: [(0, LD.jsxs)("div", {
+           ...UD({
+             className: zD()("SchematicUpload", {
+               ActiveDrag: dD
+             })
+           }),
+           children: [(0, LD.jsx)("input", {
+             ...xD({
+               accept: ".bloxdschem"
+             })
+           }), !dD && kD ? (0, LD.jsxs)(LD.Fragment, {
+             children: [(0, LD.jsx)("div", {
+               className: zD()("SchematicUploadIcon", "Active", {
+                 TooBig: pD
+               }),
+ ... (142 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L348-L349` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L774-L775) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L348-L349)

```diff
-             style: {
-               "--background-image": `url(${dO.t[OO]})`
+             onBack: () => {
+               zD("choose")
```

#### 36. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L351-L352` → after: `L777-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L777-L778) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L351-L352)

```diff
-             children: dO.q[OO]
-           }, OO) : null))
+             prepopName: "existing" === rD ? null === (JD = FD.find((DD => DD.schematicId === tD))) || void 0 === JD ? void 0 : JD.name : null
+           })]
```

#### 37. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L359-L364` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L785-L789) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L359-L364)

```diff
-         mapTypes: yO,
-         value: EO,
-         onChange: LO,
-         showAll: QO,
-         disabled: hO = !1,
-         children: VO
+         type: JD,
+         prepopName: FD,
+         ownedSchematics: kD,
+         onSubmit: sD,
+         onBack: UD
```

#### 38. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L368` → after: `L793-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L793-L798) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L368)

```diff
-       } = (0, BO.B)();
+       } = (0, hD.I)(), [dD, uD] = (0, jD.useState)(""), [pD, tD] = (0, jD.useState)(""), [yD, rD] = (0, jD.useState)(null), [GD, BD] = (0, jD.useState)(!0), SD = DD => {
+         var sD;
+         DD = null !== (sD = DD) && void 0 !== sD ? sD : dD;
+         const UD = (0, cD.ob)(DD, "new" === JD || "existing" === JD && DD !== FD);
+         return UD ? (rD(xD(UD.translationKey, UD.params)), !1) : "new" === JD && kD.find((JD => JD.name === DD)) ? (rD(xD("worldBuilder:schematicAlreadyExists")), !1) : (rD(null), !0)
+       };
```

#### 39. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L370-L375` → after: `L800-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L800-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L800-L803) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L370-L375)

```diff
-         className: zO()("BloxdForm MapTypeForm", {
-           BasicOptions: !QO
-         }),
-         children: [(0, HO.jsx)("div", {
-           className: "SectionTitle",
-           children: tO("customLobby:mapType")
+         className: "SaveSchematicWindow",
+         children: [(0, LD.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: xD("general:name")
```

#### 40. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L377-L386` → after: `L805-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L805-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L805-L839) · [Before (L377-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L377-L386)

```diff
-           level: 2,
-           className: "SectionBody",
-           children: yO.map((OO => QO || (0, nO.w)(OO) ? (0, HO.jsx)("button", {
-             type: "button",
-             className: zO()("MapType", {
-               Selected: EO === OO
-             }),
-             disabled: hO,
-             onClick: () => {
-               LO(OO)
+           className: zD()("SaveSchematicName", {
+             Error: yD
+           }),
+           forcedText: FD,
+           onValueChange: DD => {
+             uD(DD), SD(DD)
+           },
+           placeholderText: xD("worldBuilder:schematicNamePlaceholder"),
+           maxLength: cD.hb
+         }), (0, LD.jsx)("h2", {
+           className: zD()("SaveSchematicError", {
+             Hidden: !yD
+           }),
+           children: yD
+         }), (0, LD.jsx)("h2", {
+           className: zD()("SchematicPopupSubtitle", {
+ ... (19 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L388-L389` → after: `L841-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L841-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L841-L855) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L388-L389)

```diff
-             style: {
-               "--background-image": `url(${dO.k[OO]})`
+             disabled: !1,
+             className: "SaveSchematicCheckbox"
+           }), (0, LD.jsx)("h1", {
+             className: "SchematicPopupSubtitle",
+             children: xD("existing" === JD ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
+           })]
+         }), "existing" === JD && (0, LD.jsx)("div", {
+           className: "SaveSchematicLobbyCodeWarning",
+           children: xD("worldBuilder:lobbyCodeWarning")
+         }), (0, LD.jsxs)("div", {
+           className: "SaveSchematicButtons",
+           children: [(0, LD.jsx)(eD.q, {
+             className: "SaveSchematicButton",
+             onClick: () => {
+               SD() && sD(GD, dD, pD)
```

#### 42. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L391-L393` → after: `L857-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L857-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L857-L863) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L391-L393)

```diff
-             children: dO.i[OO]
-           }, OO) : null))
-         }), VO]
+             children: xD("file" === JD ? "general:download" : "general:save")
+           }), (0, LD.jsx)(eD.S, {
+             className: "SaveSchematicButton",
+             onClick: UD,
+             children: xD("general:cancel")
+           })]
+         })]
```

#### 43. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L397-L398` → after: `L1125-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1125-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/144.js#L1125-L1143) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/144.js#L397-L398)

```diff
-   7405: () => {},
-   37472: () => {}
+   7784: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD,
+       h: () => dD
+     });
+     var kD = FD(3047),
+       sD = FD(7788);
+     let UD = null;
+ 
+     function xD(DD) {
+       UD = {
+         pack: DD.metaData.id === kD.c ? null : DD
+       }
+     }
+ 
+     function dD(DD) {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L4-L19)

```diff
-   7453: (OO, yO) => {
-     yO.d = function(OO, yO) {
-       if (OO && yO) {
-         var EO = Array.isArray(yO) ? yO : yO.split(","),
-           kO = OO.name || "",
-           LO = (OO.type || "").toLowerCase(),
-           zO = LO.replace(/\/.*$/, "");
-         return EO.some((function(OO) {
-           var yO = OO.trim().toLowerCase();
-           return "." === yO.charAt(0) ? kO.toLowerCase().endsWith(yO) : yO.endsWith("/*") ? zO === yO.replace(/\/.*$/, "") : LO === yO
-         }))
-       }
-       return !0
-     }
-   },
-   7438: (OO, yO, EO) => {
+   39011: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L21` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L6-L9) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L21)

```diff
-       b: () => ty
+       b: () => YD,
+       c: () => MD,
+       f: () => aD,
+       h: () => ND
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L23-L25` → after: `L11-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L11-L23) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L23-L25)

```diff
-     var kO = EO(58),
-       LO = EO(7444),
-       zO = EO.n(LO);
+     var kD = FD(66),
+       sD = FD(414),
+       UD = FD(4150),
+       xD = FD(1530),
+       dD = FD(1862),
+       uD = FD(1788),
+       pD = FD(1447),
+       zD = FD(18),
+       jD = FD(1334),
+       tD = FD(39018),
+       eD = FD(39026),
+       yD = FD(39057);
+     const hD = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L27-L35` → after: `L25-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L25-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L25-L58) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L27-L35)

```diff
-     function nO(OO, yO, EO, kO) {
-       return new(EO || (EO = Promise))((function(LO, zO) {
-         function nO(OO) {
-           try {
-             BO(kO.next(OO))
-           } catch (yO) {
-             zO(yO)
-           }
-         }
+     function rD(DD, JD) {
+       const FD = 0 === DD.kills ? null : JD(1 === DD.kills && DD.finalKill ? "postMatch:potgFinalKill" : hD[Math.min(DD.kills, hD.length - 1)]);
+       if (0 === DD.beds) return null !== FD && void 0 !== FD ? FD : "";
+       if (null === FD) return 1 === DD.beds ? JD("postMatch:potgBedBreak") : JD("postMatch:potgBedBreaks", {
+         count: String(DD.beds)
+       });
+       const kD = 1 === DD.beds ? JD("postMatch:potgBedBreakJoined") : JD("postMatch:potgBedBreaks", {
+         count: String(DD.beds)
+       });
+       return JD("postMatch:potgKillsAndBeds", {
+         kills: FD,
+         beds: kD
+       })
+     }
+     var GD = FD(39064),
+       BD = FD(1855),
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L38-L42` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L61) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L38-L42)

```diff
-           try {
-             BO(kO.throw(OO))
-           } catch (yO) {
-             zO(yO)
-           }
+           return DD.map((DD => document.querySelector(DD))).filter((DD => null !== DD))
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L45` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L64) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L45)

```diff
-         function BO(OO) {
+         function xD() {
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L47-L49` → after: `L66-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L66-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L66-L93) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L47-L49)

```diff
-           OO.done ? LO(OO.value) : (yO = OO.value, yO instanceof EO ? yO : new EO((function(OO) {
-             OO(yO)
-           }))).then(nO, dO)
+           const JD = function() {
+               const DD = UD(cD),
+                 JD = [...DD, ...UD(CD)];
+               for (const FD of JD) sD.includes(FD) || kD.observe(FD);
+               for (const FD of sD) JD.includes(FD) || kD.unobserve(FD);
+               return sD = JD, DD
+             }(),
+             xD = FD.offsetParent;
+           if (FD.style.removeProperty(qD), FD.removeAttribute(ZD), null === xD) return;
+           const dD = FD.getBoundingClientRect(),
+             uD = xD.getBoundingClientRect(),
+             pD = function(DD, JD, FD) {
+               const kD = JD.filter((JD => JD.height > 0 && JD.left < DD.right && JD.right > DD.left));
+               let sD = DD.top,
+                 UD = !1;
+               for (let xD = 0; xD <= kD.length; xD++) {
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L51-L52` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L95-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L95-L104) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L51-L52)

```diff
-         BO((kO = kO.apply(OO, yO || [])).next())
-       }))
+         kD.observe(FD);
+         for (const DD of document.querySelectorAll(`${ID}, ${ID} .${LD.t}`)) kD.observe(DD);
+         xD();
+         const dD = setInterval(xD, 1e3);
+         window.addEventListener("resize", xD);
+         const uD = (0, nD.j)(SD.e, xD);
+         return () => {
+           kD.disconnect(), clearInterval(dD), window.removeEventListener("resize", xD), uD(), FD.style.removeProperty(qD), FD.removeAttribute(ZD)
+         }
+       }), [DD, JD])
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L55-L71` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L111-L114) · [Before (L55-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L55-L71)

```diff
-     function dO(OO, yO) {
-       var EO, kO, LO, zO, nO = {
-         label: 0,
-         sent: function() {
-           if (1 & LO[0]) throw LO[1];
-           return LO[1]
-         },
-         trys: [],
-         ops: []
-       };
-       return zO = {
-         next: dO(0),
-         throw: dO(1),
-         return: dO(2)
-       }, "function" === typeof Symbol && (zO[Symbol.iterator] = function() {
-         return this
- ... (1 more removed lines; see GitHub link above)
+     function mD(DD) {
+       TD = DD;
+       for (const JD of iD) JD()
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L73-L124` → after: `L116-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L116-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L116-L125) · [Before (L73-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L73-L124)

```diff
-       function dO(dO) {
-         return function(BO) {
-           return function(dO) {
-             if (EO) throw new TypeError("Generator is already executing.");
-             for (; zO && (zO = 0, dO[0] && (nO = 0)), nO;) try {
-               if (EO = 1, kO && (LO = 2 & dO[0] ? kO.return : dO[0] ? kO.throw || ((LO = kO.return) && LO.call(kO), 0) : kO.next) && !(LO = LO.call(kO, dO[1])).done) return LO;
-               switch (kO = 0, LO && (dO = [2 & dO[0], LO.value]), dO[0]) {
-                 case 0:
-                 case 1:
-                   LO = dO;
-                   break;
-                 case 4:
-                   return nO.label++, {
-                     value: dO[1],
-                     done: !1
-                   };
- ... (36 more removed lines; see GitHub link above)
+     function KD() {
+       const DD = ND(),
+         JD = function() {
+           const [DD, JD] = (0, kD.useState)(TD);
+           return (0, kD.useEffect)((() => {
+             const DD = () => {
+               JD(TD)
+             };
+             return iD.add(DD), DD(), () => {
+               iD.delete(DD)
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L126-L128` → after: `L127-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L127-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L127-L134) · [Before (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L126-L128)

```diff
-           }([dO, BO])
-         }
-       }
+           }), []), DD
+         }(),
+         FD = (0, GD.i)(),
+         sD = (0, tD.b)(),
+         {
+           isUiHidden: UD
+         } = (0, zD.p)(["isUiHidden"]);
+       return null === DD || JD === DD.key || FD || sD || UD ? null : DD
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L132-L151` → after: `L137-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L137-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L137-L142) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L132-L151)

```diff
-     function BO(OO, yO) {
-       var EO = "function" === typeof Symbol && OO[Symbol.iterator];
-       if (!EO) return OO;
-       var kO, LO, zO = EO.call(OO),
-         nO = [];
-       try {
-         for (;
-           (void 0 === yO || yO-- > 0) && !(kO = zO.next()).done;) nO.push(kO.value)
-       } catch (dO) {
-         LO = {
-           error: dO
-         }
-       } finally {
-         try {
-           kO && !kO.done && (EO = zO.return) && EO.call(zO)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function ED() {
+       const {
+         isTouchScreen: DD,
+         menuStack: JD
+       } = (0, zD.p)(["isTouchScreen", "menuStack"]);
+       return !DD && (0, jD.j)(JD) && !(0, jD.l)(JD, sD.n.SHOP) && !(0, jD.l)(JD, sD.n.WORLD_CODE)
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L154-L157` → after: `L162-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L162-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L162-L176) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L154-L157)

```diff
-     function HO(OO, yO, EO) {
-       if (EO || 2 === arguments.length)
-         for (var kO, LO = 0, zO = yO.length; LO < zO; LO++) !kO && LO in yO || (kO || (kO = Array.prototype.slice.call(yO, 0, LO)), kO[LO] = yO[LO]);
-       return OO.concat(kO || Array.prototype.slice.call(yO))
+     function MD() {
+       const DD = KD(),
+         JD = ED(),
+         {
+           crosshairGameView: FD
+         } = (0, zD.p)(["crosshairGameView"]);
+       return null === DD || !JD || FD ? null : (0, bD.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, bD.jsx)(aD, {
+           offer: DD,
+           close: () => {
+             mD(DD.key)
+           }
+         })
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L244-L268` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L179-L181) · [Before (L244-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L244-L268)

```diff
-     function hO(OO, yO) {
-       var EO = function(OO) {
-         var yO = OO.name;
-         if (yO && -1 !== yO.lastIndexOf(".") && !OO.type) {
-           var EO = yO.split(".").pop().toLowerCase(),
-             kO = QO.get(EO);
-           kO && Object.defineProperty(OO, "type", {
-             value: kO,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return OO
-       }(OO);
-       if ("string" !== typeof EO.path) {
- ... (9 more removed lines; see GitHub link above)
+     function ND() {
+       const DD = (0, UD.n)("matchReplay");
+       return null !== DD && (0, eD.e)(DD.key) ? null : DD
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L273` → after: `L185-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L185-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L185-L231) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L273)

```diff
-       return "object" === typeof OO && null !== OO
+       let {
+         offer: JD,
+         close: FD,
+         escHint: kD = !1
+       } = DD;
+       const {
+         t: sD
+       } = (0, pD.I)(), UD = (0, BD.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+         isTouchScreen: jD
+       } = (0, zD.p)(["isTouchScreen"]);
+       return (0, bD.jsxs)(xD.e, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== JD.play && (0, bD.jsxs)("div", {
+           className: "MatchReplayCardText",
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L276-L279` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L248-L250) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L276-L279)

```diff
-     function gO(OO) {
-       return UO(OO.target.files).map((function(OO) {
-         return hO(OO)
-       }))
+     function uD() {
+       const [DD, JD] = (0, kD.useState)(xD);
+       return (0, kD.useEffect)((() => (JD(xD), dD.add(JD))), []), DD
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L283-L293` → after: `L255-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L255-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L255-L264) · [Before (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L283-L293)

```diff
-       return nO(this, void 0, void 0, (function() {
-         return dO(this, (function(yO) {
-           switch (yO.label) {
-             case 0:
-               return [4, Promise.all(OO.map((function(OO) {
-                 return OO.getFile()
-               })))];
-             case 1:
-               return [2, yO.sent().map((function(OO) {
-                 return hO(OO)
-               }))]
+       return function(DD) {
+         const [JD, FD] = (0, kD.useState)((() => performance.now() >= DD));
+         return (0, kD.useEffect)((() => {
+           const JD = DD - performance.now();
+           if (JD <= 0) return void FD(!0);
+           const kD = window.setTimeout((() => {
+             FD(!0)
+           }), JD);
+           return () => {
+             window.clearTimeout(kD)
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L295-L296` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L266-L267) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L295-L296)

```diff
-         }))
-       }))
+         }), [DD]), JD
+       }(DD + pD)
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L299-L316` → after: `L272-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L272-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L272-L277) · [Before (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L299-L316)

```diff
-     function bO(OO, yO) {
-       return nO(this, void 0, void 0, (function() {
-         var EO;
-         return dO(this, (function(kO) {
-           switch (kO.label) {
-             case 0:
-               return OO.items ? (EO = UO(OO.items).filter((function(OO) {
-                 return "file" === OO.kind
-               })), "drop" !== yO ? [2, EO] : [4, Promise.all(EO.map(RO))]) : [3, 2];
-             case 1:
-               return [2, DO(KO(kO.sent()))];
-             case 2:
-               return [2, DO(UO(OO.files).map((function(OO) {
-                 return hO(OO)
-               })))]
-           }
- ... (2 more removed lines; see GitHub link above)
+     function eD(DD) {
+       (0, kD.useEffect)((() => {
+         if (DD) return rD(jD + 1, tD), () => {
+           rD(jD - 1, tD)
+         }
+       }), [DD])
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L320-L322` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L281-L289) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L320-L322)

```diff
-       return OO.filter((function(OO) {
-         return -1 === VO.indexOf(OO.name)
-       }))
+       (0, kD.useEffect)((() => {
+         if (DD) return UD.e.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           UD.e.set({
+             isChatFoldedByPostMatch: !1
+           })
+         }
+       }), [DD])
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L326-L331` → after: `L293-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L293-L297) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L326-L331)

```diff
-       if (null === OO) return [];
-       for (var yO = [], EO = 0; EO < OO.length; EO++) {
-         var kO = OO[EO];
-         yO.push(kO)
-       }
-       return yO
+       (0, kD.useEffect)((() => {
+         if (DD) return rD(jD, tD + 1), () => {
+           rD(jD, tD - 1)
+         }
+       }), [DD])
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L334-L337` → after: `L300-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L300-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L300-L307) · [Before (L334-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L334-L337)

```diff
-     function RO(OO) {
-       if ("function" !== typeof OO.webkitGetAsEntry) return cO(OO);
-       var yO = OO.webkitGetAsEntry();
-       return yO && yO.isDirectory ? fO(yO) : cO(OO)
+     function rD(DD, JD) {
+       jD = DD, tD = JD, UD.e.set({
+         isUiHiddenByPostMatch: DD > 0
+       });
+       const FD = DD + JD > 0;
+       FD !== xD && (xD = FD, dD.forEach((DD => {
+         DD(FD)
+       })))
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L340-L343` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L316-L317) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L340-L343)

```diff
-     function KO(OO) {
-       return OO.reduce((function(OO, yO) {
-         return HO(HO([], BO(OO), !1), BO(Array.isArray(yO) ? KO(yO) : [yO]), !1)
-       }), [])
+     function sD() {
+       return (0, kD.f)("Leave current game and play recording?")
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L346-L350` → after: `L330-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L330-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L330-L336) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L346-L350)

```diff
-     function cO(OO) {
-       var yO = OO.getAsFile();
-       if (!yO) return Promise.reject("".concat(OO, " is not a File"));
-       var EO = hO(yO);
-       return Promise.resolve(EO)
+     function xD(DD, JD, FD) {
+       var UD;
+       console.error(JD), kD.NotificationProvider.showAlertPopup({
+         title: DD,
+         subtitle: null !== (UD = (0, sD.m)(JD)) && void 0 !== UD ? UD : FD,
+         confirmText: "OK"
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L354-L356` → after: `L340-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L340-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L340-L552) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L354-L356)

```diff
-       return nO(this, void 0, void 0, (function() {
-         return dO(this, (function(yO) {
-           return [2, OO.isDirectory ? fO(OO) : GO(OO)]
+       xD(UD, DD, sD.e.cantOpen.text)
+     }
+   },
+   39029: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => tD,
+       e: () => jD,
+       i: () => eD
+     });
+     var kD = FD(66),
+       sD = FD(2711),
+       UD = FD(39038),
+       xD = FD(424);
+     const dD = "Someone";
+     class uD {
+       constructor(DD, JD) {
+ ... (197 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L359` → after: `L571-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L571-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L571-L577) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L359)

```diff
-     }
+     }), (() => {
+       var DD, JD;
+       return null !== (DD = null === (JD = sD.gameBridge.latest("replay")) || void 0 === JD ? void 0 : JD.id) && void 0 !== DD ? DD : null
+     }), (() => {
+       var DD, JD;
+       return null !== (DD = null === (JD = sD.gameBridge.latest("replayEdits")) || void 0 === JD ? void 0 : JD.playbackMark) && void 0 !== DD ? DD : null
+     }));
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L361-L394` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L579-L580) · [Before (L361-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L361-L394)

```diff
-     function fO(OO) {
-       var yO = OO.createReader();
-       return new Promise((function(OO, EO) {
-         var kO = [];
-         ! function LO() {
-           var zO = this;
-           yO.readEntries((function(yO) {
-             return nO(zO, void 0, void 0, (function() {
-               var zO, nO, BO;
-               return dO(this, (function(dO) {
-                 switch (dO.label) {
-                   case 0:
-                     if (yO.length) return [3, 5];
-                     dO.label = 1;
-                   case 1:
-                     return dO.trys.push([1, 3, , 4]), [4, Promise.all(kO)];
- ... (18 more removed lines; see GitHub link above)
+     function jD(DD, JD) {
+       return zD.open(DD, (() => (0, UD.c)().open(DD, JD)))
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L397-L409` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L583-L584) · [Before (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L397-L409)

```diff
-     function GO(OO) {
-       return nO(this, void 0, void 0, (function() {
-         return dO(this, (function(yO) {
-           return [2, new Promise((function(yO, EO) {
-             OO.file((function(EO) {
-               var kO = hO(EO, OO.fullPath);
-               yO(kO)
-             }), (function(OO) {
-               EO(OO)
-             }))
-           }))]
-         }))
-       }))
+     function tD(DD, JD, FD) {
+       zD.noteCrop(DD, JD, FD)
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L414-L420` → after: `L588-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L588-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L588-L614) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L414-L420)

```diff
-       return function(OO) {
-         if (Array.isArray(OO)) return oO(OO)
-       }(OO) || function(OO) {
-         if ("undefined" !== typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
-       }(OO) || sO(OO) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       const [, JD] = (0, kD.useReducer)((DD => DD + 1), 0);
+       (0, kD.useEffect)((() => (JD(), zD.subscribe(JD))), []), (0, kD.useEffect)((() => {
+         zD.noteReplayId(DD)
+       }), [DD]);
+       const FD = zD.momentsFor(DD),
+         sD = zD.openedMarkFor(DD),
+         UD = zD.scopeFor(DD),
+         xD = null === FD || null === FD.me ? "all" : null !== UD && void 0 !== UD ? UD : FD.ownRecording ? "me" : "all",
+         pD = (0, kD.useMemo)((() => null === FD ? [] : function(DD, JD) {
+           const FD = new uD(DD, null === DD.me ? "all" : JD);
+           return DD.moments.filter((DD => FD.shows(DD))).map((DD => FD.marker(DD)))
+         }(FD, xD)), [FD, xD]),
+         jD = (0, kD.useCallback)((JD => {
+           null !== DD && zD.chooseScope(DD, JD)
+         }), [DD]);
+       return (0, kD.useMemo)((() => {
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L423-L431` → after: `L624-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L624-L627) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L423-L431)

```diff
-     function JO(OO, yO) {
-       var EO = Object.keys(OO);
-       if (Object.getOwnPropertySymbols) {
-         var kO = Object.getOwnPropertySymbols(OO);
-         yO && (kO = kO.filter((function(yO) {
-           return Object.getOwnPropertyDescriptor(OO, yO).enumerable
-         }))), EO.push.apply(EO, kO)
-       }
-       return EO
+     function UD() {
+       const DD = (0, sD.n)(),
+         JD = (0, kD.h)("replay", (DD => null !== DD));
+       return DD || JD
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L435-L443` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L649) · [Before (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L435-L443)

```diff
-       for (var yO = 1; yO < arguments.length; yO++) {
-         var EO = null != arguments[yO] ? arguments[yO] : {};
-         yO % 2 ? JO(Object(EO), !0).forEach((function(yO) {
-           mO(OO, yO, EO[yO])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : JO(Object(EO)).forEach((function(yO) {
-           Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
-         }))
-       }
-       return OO
+       return eD.has(DD)
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L445-L452` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L651-L652) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L445-L452)

```diff
- 
-     function mO(OO, yO, EO) {
-       return yO in OO ? Object.defineProperty(OO, yO, {
-         value: EO,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : OO[yO] = EO, OO
+     async function hD(DD) {
+       await LD(await (0, UD.e)(DD))
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L454-L463` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L654-L656) · [Before (L454-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L454-L463)

```diff
- 
-     function jO(OO, yO) {
-       return function(OO) {
-         if (Array.isArray(OO)) return OO
-       }(OO) || function(OO, yO) {
-         var EO = null == OO ? null : "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
-         if (null == EO) return;
-         var kO, LO, zO = [],
-           nO = !0,
-           dO = !1;
+     async function rD(DD, JD) {
+       if (!tD && GD(DD)) {
+         tD = !0;
```

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L465-L468` → after: `L658-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L658-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L658-L672) · [Before (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L465-L468)

```diff
-           for (EO = EO.call(OO); !(nO = (kO = EO.next()).done) && (zO.push(kO.value), !yO || zO.length !== yO); nO = !0);
-         } catch (BO) {
-           dO = !0, LO = BO
-         } finally {
+           if (!await (0, pD.d)() || !GD(DD)) return;
+           const kD = await (0, UD.e)(DD).catch((JD => {
+             var FD;
+             JD instanceof Error && JD.message === xD.e.matchNotKept.text && (eD.add(DD), (null === (FD = sD.e.values.matchReplay) || void 0 === FD ? void 0 : FD.key) === DD && sD.e.apply({
+               matchReplay: null
+             }));
+             throw JD
+           }));
+           if (!GD(DD)) return;
+           (0, jD.i)();
+           const {
+             pathname: dD,
+             search: uD
+           } = window.location;
+           dD.startsWith("/play/") && (0, zD.g)(dD + uD);
```

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L470-L472` → after: `L674-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L674-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L674-L682) · [Before (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L470-L472)

```diff
-             nO || null == EO.return || EO.return()
-           } finally {
-             if (dO) throw LO
+             await LD({
+               bytes: kD.bytes,
+               source: {
+                 ...kD.source,
+                 followEntityId: JD
+               }
+             })
+           } catch (FD) {
+             throw BD() && (0, zD.g)("/"), FD
```

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L489-L492` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L690-L692) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L489-L492)

```diff
-     function oO(OO, yO) {
-       (null == yO || yO > OO.length) && (yO = OO.length);
-       for (var EO = 0, kO = new Array(yO); EO < yO; EO++) kO[EO] = OO[EO];
-       return kO
+     function GD(DD) {
+       var JD;
+       return (null === (JD = sD.e.values.matchReplay) || void 0 === JD ? void 0 : JD.key) === DD && BD() && !(0, dD.f)()
```

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L523-L525` → after: `L695-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L695-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L695-L700) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L523-L525)

```diff
-     function YO(OO, yO) {
-       var EO = "application/x-moz-file" === OO.type || (0, ZO.d)(OO, yO);
-       return [EO, EO ? null : qO(yO)]
+     function BD() {
+       const {
+         websocketUrl: DD,
+         replay: JD
+       } = kD.gameBridge.latest("connectedGame");
+       return null !== DD && !JD
```

#### 38. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L527-L536` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L702-L703) · [Before (L527-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L527-L536)

```diff
- 
-     function XO(OO, yO, EO) {
-       if (aO(OO.size))
-         if (aO(yO) && aO(EO)) {
-           if (OO.size > EO) return [!1, xO(EO)];
-           if (OO.size < yO) return [!1, NO(yO)]
-         } else {
-           if (aO(yO) && OO.size < yO) return [!1, NO(yO)];
-           if (aO(EO) && OO.size > EO) return [!1, xO(EO)]
-         } return [!0, null]
+     async function LD(DD) {
+       (0, dD.j)(!0), await (0, uD.e)(DD.bytes, DD.source), kD.gameBridge.send("setReplayPlaying", !0)
```

#### 39. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L540` → after: `L721-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L721-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L721-L746) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L540)

```diff
-       return void 0 !== OO && null !== OO
+       let {
+         game: JD
+       } = DD;
+       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kD = (0, pD.f)(JD, FD),
+         tD = (0, dD.e)(kD),
+         eD = void 0 !== tD.blurhash;
+       return (0, jD.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
+           loaderType: "Secondary"
+         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
+           className: sD()("SchematicImage", zD.i, {
+             SchematicImageFadeIn: tD.fadeIn && !eD
+           }),
+           style: (0, zD.h)(tD),
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L544` → after: `L757-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L757-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L757-L765) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L544)

```diff
-       return "function" === typeof OO.isPropagationStopped ? OO.isPropagationStopped() : "undefined" !== typeof OO.cancelBubble && OO.cancelBubble
+       let {
+         children: JD,
+         showing: FD,
+         globallyUniqueKey: UD,
+         alwaysMountChildren: xD = !1,
+         doGameplayStartStopOnShow: dD = !0,
+         keepsMovement: uD = !1
+       } = DD;
+       return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
```

#### 41. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L548-L550` → after: `L795-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L795-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L795-L813) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L548-L550)

```diff
-       return OO.dataTransfer ? Array.prototype.some.call(OO.dataTransfer.types, (function(OO) {
-         return "Files" === OO || "application/x-moz-file" === OO
-       })) : !!OO.target && !!OO.target.files
+       const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
+       return (0, kD.useLayoutEffect)((() => {
+         if (!DD) return;
+         const JD = document.querySelector(`.${pD}`),
+           FD = document.querySelector(`.${zD}`),
+           kD = () => {
+             const kD = DD.getBoundingClientRect(),
+               sD = JD ? JD.getBoundingClientRect().right : 0,
+               xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
+               dD = kD.left < sD + uD,
+               pD = kD.right > xD - uD;
+             UD(dD || pD)
+           };
+         kD();
+         const sD = new ResizeObserver(kD);
+         return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L553-L554` → after: `L822-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L822-L825) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L553-L554)

```diff
-     function rO(OO) {
-       OO.preventDefault()
+     function LD(DD, JD, FD) {
+       for (const kD of FD) JD.includes(kD) || DD.observe(kD);
+       for (const kD of JD) FD.includes(kD) || DD.unobserve(kD);
+       return FD
```

#### 43. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L557-L564` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L828-L829) · [Before (L557-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L557-L564)

```diff
-     function WO() {
-       for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
-       return function(OO) {
-         for (var EO = arguments.length, kO = new Array(EO > 1 ? EO - 1 : 0), LO = 1; LO < EO; LO++) kO[LO - 1] = arguments[LO];
-         return yO.some((function(yO) {
-           return !CO(OO) && yO && yO.apply(void 0, [OO].concat(kO)), CO(OO)
-         }))
-       }
+     function SD(DD, JD) {
+       return nD(DD).some((DD => qD(DD, JD)))
```

#### 44. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L567-L568` → after: `L832-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L832-L836) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L567-L568)

```diff
-     function AO(OO) {
-       return "audio/*" === OO || "video/*" === OO || "image/*" === OO || "text/*" === OO || /\w+\/[-+.\w]+/g.test(OO)
+     function fD(DD, JD) {
+       return nD(DD).some((DD => {
+         var FD;
+         return DD.getBoundingClientRect().bottom > JD.top && 0 !== (null === (FD = DD.closest(`.${dD.i}-exit`)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().height) && qD(DD, JD)
+       }))
```

#### 45. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L572` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L840) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(OO)
+       return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
```

#### 46. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L579-L586` → after: `L843-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L843-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L843-L846) · [Before (L579-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L579-L586)

```diff
-     function Ey(OO) {
-       return function(OO) {
-         if (Array.isArray(OO)) return zy(OO)
-       }(OO) || function(OO) {
-         if ("undefined" !== typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
-       }(OO) || Ly(OO) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+     function qD(DD, JD) {
+       const FD = DD.getBoundingClientRect(),
+         kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
+       return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
```

#### 47. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L589-L607` → after: `L854-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L854-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L854-L873) · [Before (L589-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L589-L607)

```diff
-     function ky(OO, yO) {
-       return function(OO) {
-         if (Array.isArray(OO)) return OO
-       }(OO) || function(OO, yO) {
-         var EO = null == OO ? null : "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
-         if (null == EO) return;
-         var kO, LO, zO = [],
-           nO = !0,
-           dO = !1;
-         try {
-           for (EO = EO.call(OO); !(nO = (kO = EO.next()).done) && (zO.push(kO.value), !yO || zO.length !== yO); nO = !0);
-         } catch (BO) {
-           dO = !0, LO = BO
-         } finally {
-           try {
-             nO || null == EO.return || EO.return()
- ... (3 more removed lines; see GitHub link above)
+     function cD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
+         FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
+       return (0, kD.useLayoutEffect)((() => {
+         if (!DD) return;
+         const kD = new ResizeObserver((() => {
+           nD()
+         }));
+         kD.observe(DD), JD && JD !== DD && kD.observe(JD);
+         let dD = [],
+           tD = null;
+ 
+         function GD(DD, JD, FD) {
+           pD((kD => kD.top === DD && kD.bottom === JD && kD.belowToasts === FD ? kD : {
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L615-L620` → after: `L876-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L876-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L876-L917) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L615-L620)

```diff
-     function Ly(OO, yO) {
-       if (OO) {
-         if ("string" === typeof OO) return zy(OO, yO);
-         var EO = Object.prototype.toString.call(OO).slice(8, -1);
-         return "Object" === EO && OO.constructor && (EO = OO.constructor.name), "Map" === EO || "Set" === EO ? Array.from(OO) : "Arguments" === EO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(EO) ? zy(OO, yO) : void 0
-       }
+         function fD(DD) {
+           var FD, kD;
+           const sD = null !== (FD = null === JD || void 0 === JD || null === (kD = JD.offsetParent) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== FD ? FD : 0;
+           return Math.ceil(DD + uD / 2) - Math.round(sD)
+         }
+ 
+         function nD() {
+           var JD;
+           const UD = DD.getBoundingClientRect(),
+             xD = Math.ceil(UD.bottom),
+             pD = function() {
+               var DD, JD;
+               const FD = yD.map((DD => document.querySelector(DD))).filter((DD => null !== DD));
+               tD = sD ? document.querySelector(rD) : null;
+               const UD = null === (DD = tD) || void 0 === DD ? void 0 : DD.closest(hD),
+                 xD = null === (JD = tD) || void 0 === JD ? void 0 : JD.closest(`.${jD}`);
+ ... (26 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L623-L626` → after: `L939-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L939-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L939-L943) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L623-L626)

```diff
-     function zy(OO, yO) {
-       (null == yO || yO > OO.length) && (yO = OO.length);
-       for (var EO = 0, kO = new Array(yO); EO < yO; EO++) kO[EO] = OO[EO];
-       return kO
+     function tD() {
+       const DD = pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM);
+       return null === DD ? null : (pD.currentUrl.removeSearchParam(pD.MATCH_REPLAY_PARAM), function(DD) {
+         return "string" === typeof DD && xD.test(DD)
+       }(DD) ? DD : null)
```

#### 50. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L629-L637` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L946-L947) · [Before (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L629-L637)

```diff
-     function ny(OO, yO) {
-       var EO = Object.keys(OO);
-       if (Object.getOwnPropertySymbols) {
-         var kO = Object.getOwnPropertySymbols(OO);
-         yO && (kO = kO.filter((function(yO) {
-           return Object.getOwnPropertyDescriptor(OO, yO).enumerable
-         }))), EO.push.apply(EO, kO)
-       }
-       return EO
+     function eD() {
+       return pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM)
```

#### 51. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L641-L647` → after: `L951-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L951-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L951-L971) · [Before (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L641-L647)

```diff
-       for (var yO = 1; yO < arguments.length; yO++) {
-         var EO = null != arguments[yO] ? arguments[yO] : {};
-         yO % 2 ? ny(Object(EO), !0).forEach((function(yO) {
-           By(OO, yO, EO[yO])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : ny(Object(EO)).forEach((function(yO) {
-           Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
-         }))
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eD();
+       if (null === JD) return DD;
+       const FD = new URL(DD, window.location.origin);
+       return FD.searchParams.set(pD.MATCH_REPLAY_PARAM, JD), FD.pathname + FD.search + FD.hash
+     }
+     async function hD(DD) {
+       (0, jD.i)(jD.e.matchDownloading);
+       try {
+         return {
+           bytes: await uD.b.getMatchReplay(await zD.userContextManager.getCurrentUserContext(), DD),
+           source: {
+             fileName: DD.slice(DD.lastIndexOf("/") + 1)
+           }
+         }
+       } catch (FD) {
+         const DD = FD instanceof dD.c && 435 === FD.httpCode && ("object" === typeof(JD = FD.responseBody) && null !== JD && JD.reason === kD.reason) ? jD.e.matchNotKept : jD.e.matchDownloadFailed;
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L649` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L973) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L649)

```diff
-       return OO
+       var JD
```

#### 53. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L651-L658` → after: `L975-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L975-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L975-L995) · [Before (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L651-L658)

```diff
- 
-     function By(OO, yO, EO) {
-       return yO in OO ? Object.defineProperty(OO, yO, {
-         value: EO,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : OO[yO] = EO, OO
+   },
+   12098: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD
+     });
+     var kD = FD(18),
+       sD = FD(3031),
+       UD = FD(1748),
+       xD = FD(1812),
+       dD = FD(6457);
+     const uD = async () => {
+       if ((0, xD.j)()) {
+         if (!0 !== await UD.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L661-L674` → after: `L1006-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L1006-L1007) · [Before (L661-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L661-L674)

```diff
-     function Hy(OO, yO) {
-       if (null == OO) return {};
-       var EO, kO, LO = function(OO, yO) {
-         if (null == OO) return {};
-         var EO, kO, LO = {},
-           zO = Object.keys(OO);
-         for (kO = 0; kO < zO.length; kO++) EO = zO[kO], yO.indexOf(EO) >= 0 || (LO[EO] = OO[EO]);
-         return LO
-       }(OO, yO);
-       if (Object.getOwnPropertySymbols) {
-         var zO = Object.getOwnPropertySymbols(OO);
-         for (kO = 0; kO < zO.length; kO++) EO = zO[kO], yO.indexOf(EO) >= 0 || Object.prototype.propertyIsEnumerable.call(OO, EO) && (LO[EO] = OO[EO])
-       }
-       return LO
+     function sD(DD) {
+       kD = DD
```

#### 55. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L754-L1076` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L1011) · [Before (L754-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L754-L1076)

```diff
-       var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         yO = dy(dy({}, hy), OO),
-         EO = yO.accept,
-         LO = yO.disabled,
-         zO = yO.getFilesFromEvent,
-         nO = yO.maxSize,
-         dO = yO.minSize,
-         BO = yO.multiple,
-         HO = yO.maxFiles,
-         QO = yO.onDragEnter,
-         hO = yO.onDragLeave,
-         VO = yO.onDragOver,
-         tO = yO.onDrop,
-         gO = yO.onDropAccepted,
-         wO = yO.onDropRejected,
-         bO = yO.onFileDialogCancel,
- ... (307 more removed lines; see GitHub link above)
+       return kD
```

#### 56. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1078-L1111` → after: `L1013-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1013-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L1013-L1034) · [Before (L1078-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L1078-L1111)

```diff
- 
-     function gy(OO, yO) {
-       switch (yO.type) {
-         case "focus":
-           return dy(dy({}, OO), {}, {
-             iG: !0
-           });
-         case "blur":
-           return dy(dy({}, OO), {}, {
-             iG: !1
-           });
-         case "openDialog":
-           return dy(dy({}, Vy), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (18 more removed lines; see GitHub link above)
+     let xD = !1;
+     async function dD(DD, JD) {
+       if (!xD) {
+         xD = !0;
+         try {
+           const [{
+             reloadBloxd: kD
+           }, {
+             NotificationProvider: sD
+           }] = await Promise.all([Promise.resolve().then((() => FD(2481))), Promise.resolve().then((() => FD(1748)))]);
+           if (!DD || !0 === await sD.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+ ... (6 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1114-L1115` → after: `L1037-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1037-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/145.js#L1037-L1054) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/145.js#L1114-L1115)

```diff
- 
-     function wy() {}
+   },
+   39045: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       f: () => xD
+     });
+     var kD = FD(2711),
+       sD = FD(1748);
+     async function UD(DD) {
+       return !0 === await sD.NotificationProvider.showPromptPopup({
+         title: DD,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
+     }
+     async function xD(DD) {
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L5-L289` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L4-L22) · [Before (L5-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L5-L289)

```diff
-   8688: function(OO, yO, EO) {
-     var kO;
-     ! function() {
-       var LO, zO = 1e9,
-         nO = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         dO = !0,
-         BO = "[DecimalError] ",
-         HO = BO + "Invalid argument: ",
-         QO = BO + "Exponent out of range: ",
-         hO = Math.floor,
- ... (269 more removed lines; see GitHub link above)
+   42121: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => rD,
+       c: () => BD,
+       g: () => eD,
+       k: () => SD,
+       o: () => tD,
+       r: () => LD,
+       s: () => GD
+     });
+     var kD = FD(38704),
+       sD = FD(4181),
+       UD = FD(4184),
+       xD = FD(11924),
+       dD = FD(1855),
+       uD = FD(41707),
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L291-L306` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L24-L29) · [Before (L291-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L291-L306)

```diff
-       function vO(OO, yO) {
-         var EO, kO, zO, nO, HO, QO, hO, VO, tO, gO = 1,
-           wO = OO,
-           bO = wO.d,
-           DO = wO.constructor,
-           UO = DO.precision;
-         if (wO.s < 1) throw Error(BO + (wO.s ? "NaN" : "-Infinity"));
-         if (wO.eq(LO)) return new DO(0);
-         if (null == yO ? (dO = !1, VO = UO) : VO = yO, wO.eq(10)) return null == yO && (dO = !0), GO(DO, VO);
-         if (VO += 10, DO.precision = VO, kO = (EO = KO(bO)).charAt(0), nO = fO(wO), !(Math.abs(nO) < 15e14)) return hO = GO(DO, VO + 2, UO).times(nO + ""), wO = vO(new DO(kO + "." + EO.slice(1)), VO - 10).plus(hO), DO.precision = UO, null == yO ? (dO = !0, pO(wO, UO)) : wO;
-         for (; kO < 7 && 1 != kO || 1 == kO && EO.charAt(1) > 3;) kO = (EO = KO((wO = wO.times(OO)).d)).charAt(0), gO++;
-         for (nO = fO(wO), kO > 1 ? (wO = new DO("0." + EO), nO++) : wO = new DO(kO + "." + EO.slice(1)), QO = HO = wO = cO(wO.minus(LO), wO.plus(LO), VO), tO = pO(wO.times(wO), VO), zO = 3;;) {
-           if (HO = pO(HO.times(tO), VO), KO((hO = QO.plus(cO(HO, new DO(zO), VO))).d).slice(0, VO) === KO(QO.d).slice(0, VO)) return QO = QO.times(2), 0 !== nO && (QO = QO.plus(GO(DO, VO + 2, UO).times(nO + ""))), QO = cO(QO, new DO(gO), VO), DO.precision = UO, null == yO ? (dO = … [truncated]
-           QO = hO, zO += 2
-         }
-       }
+     function tD() {
+       var DD;
+       return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
+         children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
+       })
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L308-L321` → after: `L31-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L31-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/146.js#L31-L47) · [Before (L308-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/146.js#L308-L321)

```diff
-       function JO(OO, yO) {
-         var EO, kO, LO;
-         for ((EO = yO.indexOf(".")) > -1 && (yO = yO.replace(".", "")), (kO = yO.search(/e/i)) > 0 ? (EO < 0 && (EO = kO), EO += +yO.slice(kO + 1), yO = yO.substring(0, kO)) : EO < 0 && (EO = yO.length), kO = 0; 48 === yO.charCodeAt(kO);) ++kO;
-         for (LO = yO.length; 48 === yO.charCodeAt(LO - 1);) --LO;
-         if (yO = yO.slice(kO, LO)) {
-           if (LO -= kO, EO = EO - kO - 1, OO.e = hO(EO / 7), OO.d = [], kO = (EO + 1) % 7, EO < 0 && (kO += 7), kO < LO) {
-             for (kO && OO.d.push(+yO.slice(0, kO)), LO -= 7; kO < LO;) OO.d.push(+yO.slice(kO, kO += 7));
-             kO = 7 - (yO = yO.slice(kO)).length
-           } else kO -= LO;
-           for (; kO--;) yO += "0";
-           if (OO.d.push(+yO), dO && (OO.e > bO || OO.e < -bO)) throw Error(QO + EO)
-         } else OO.s = 0, OO.e = 0, OO.d = [0];
-         return OO
-       }
+     function eD(DD) {
+       var JD;
+       let {
+         show: FD
+       } = DD;
+       (0, dD.i)(sD.e, (0, sD.y)());
+       const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
+       return (0, pD.useEffect)((() => {
+         var DD;
+         FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
+       }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
+         showing: FD,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === uD || void 0 === uD ? void 0 : uD.content
+       })
+     }
+ ... (1 more added lines; see GitHub link above)
```
