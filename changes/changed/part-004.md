# Changed — Bundle Modifications Report (Part 004 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `4 / 76` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 11. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L109-L115` → after: `L127-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L127-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L127-L138) · [Before (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L109-L115)

```diff
-         className: "ApprovalInfoPopupBody",
-         children: [(0, AW.jsx)("h1", {
-           className: "ApprovalInfoPopupTitle",
-           children: xW("studio:approvalTitle")
-         }), !kW && !MW && (0, AW.jsx)("div", {
-           className: "ApprovalInfoPopupLoader",
-           children: (0, AW.jsx)(cW.d, {})
+         className: "CustomTexturePackContainer",
+         children: [(0, rC.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [RC("settingsMenu:customTextureWarning"), ".", (0, rC.jsx)("br", {}), RC("settingsMenu:viewDocumentation"), ":", " ", (0, rC.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), nC && (0, rC.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [RC("general:error"), ": ", nC]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L117` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L140) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L117)

```diff
-           className: "ApprovalInfoPopupError",
+           className: "CustomTextureError",
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L119-L150` → after: `L142-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L142-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L142-L160) · [Before (L119-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L119-L150)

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
- ... (16 more removed lines; see GitHub link above)
+         }), (0, rC.jsxs)("div", {
+           ...sC({
+             className: PC()("CustomTextureFolderUpload", {
+               ActiveDrag: UC,
+               Disabled: yC
+             })
+           }),
+           children: [(0, rC.jsx)("input", {
+             ...ZC({
+               webkitdirectory: "true"
+             })
+           }), EC && (0, rC.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, rC.jsx)(KC.e, {})
+           }), !EC && !UC && DC && (0, rC.jsxs)(rC.Fragment, {
+             children: [(0, rC.jsx)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L152-L164` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L162-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L162-L170) · [Before (L152-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L152-L164)

```diff
-             }), null !== kW.manualOverride && (0, AW.jsx)(wW.f, {
-               tooltipInner: (0, AW.jsx)("div", {
-                 children: xW("studio:approvalClearOverrideTooltip")
-               }),
-               children: (0, AW.jsxs)(EW.f, {
-                 className: "ApprovalInfoPopupActionButton",
-                 onClick: () => {
-                   TW(null)
-                 },
-                 disabled: SW,
-                 children: [(0, AW.jsx)(tW.c, {
-                   name: "arrows-rotate"
-                 }), " ", xW("studio:approvalClearOverride")]
+             }), (0, rC.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: DC
+             })]
+           }), !EC && (UC || !DC) && (0, rC.jsxs)(rC.Fragment, {
+             children: [(0, rC.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, rC.jsx)(cC.b, {
+                 name: "up-from-bracket"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L172` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L187) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L172)

```diff
-   7482: (WW, iW, OW) => {
+   6214: (CC, DC, lC) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L175` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L190) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L175)

```diff
-       h: () => PW
+       i: () => vC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L177-L186` → after: `L192-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L192-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L192-L197) · [Before (L177-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L177-L186)

```diff
-     var mW = OW(344),
-       EW = OW(1172);
-     const NW = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     var oC = lC(81),
+       aC = lC(1700),
+       PC = lC(1312),
+       AC = lC(125),
+       KC = lC(4573),
+       LC = lC(1431);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L189-L247` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L200) · [Before (L189-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L189-L247)

```diff
-       const {
-         t: WW,
-         selectedLanguage: iW
-       } = (0, EW.B)();
-       return {
-         statusText: iW => WW(NW[iW]),
-         rowText: OW => {
-           const NW = (WW, OW) => (0, mW.$)((0, EW.k)(iW.code, WW), 0, OW),
-             PW = (iW, OW) => null === OW ? iW : WW("studio:approvalWithMinDays", {
-               value: iW,
-               days: OW
-             });
-           switch (OW.kind) {
-             case "ownerAccountAge": {
-               const iW = OW.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
- ... (43 more removed lines; see GitHub link above)
+       return !(0, AC.isMobile)()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L288-L289` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L205-L207) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L288-L289)

```diff
-         schematicId: iW,
-         takedown: OW
+         disabled: DC,
+         openFolderPicker: lC,
+         onFiles: AC
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L293-L307` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L211) · [Before (L293-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L293-L307)

```diff
-       } = (0, lW.B)(), {
-         userContext: NW
-       } = (0, AW.e)(), [PW, LW] = (0, mW.useState)(function(WW) {
-         switch (WW) {
-           case "available":
-             return "closed";
-           case "asked":
-             return "sent";
-           case "unavailable":
-             return null
-         }
-       }(OW.review)), [cW, wW] = (0, mW.useState)(""), [tW, ZW] = (0, mW.useState)(null), xW = null !== OW.policyId && null !== OW.at ? EW("creatorModeration:bannerTitle", {
-         date: new Date(OW.at).toLocaleDateString(),
-         policyName: (0, HW.h)(EW, OW.policyId)
-       }) : EW("creatorModeration:bannerTitleLegacy");
+       } = (0, PC.E)(), cC = (0, oC.useRef)(null);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L309-L326` → after: `L213-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L213-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L213-L229) · [Before (L309-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L309-L326)

```diff
-         className: "ManageWarningBanner StudioTakedownBanner",
-         children: [(0, nW.jsx)("div", {
-           className: "StudioTakedownBannerTitle",
-           children: xW
-         }), null !== OW.reason && (0, nW.jsx)("div", {
-           children: EW("creatorModeration:moderatorNote", {
-             reason: OW.reason
-           })
-         }), (0, nW.jsx)("div", {
-           children: (0, HW.e)(EW, OW.policyId)
-         }), 1 === OW.recentStrikeCount && (0, nW.jsx)("div", {
-           children: EW("creatorModeration:strikeOne")
-         }), OW.recentStrikeCount > 1 && (0, nW.jsx)("div", {
-           children: EW("creatorModeration:strikeMany", {
-             count: OW.recentStrikeCount
-           })
- ... (2 more removed lines; see GitHub link above)
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, LC.jsx)("input", {
+           ref: cC,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(CC) {
+             const DC = Array.from(CC.target.files);
+             CC.target.value = "", AC(DC)
+           }
+         }), vC() && (0, LC.jsx)(aC.f, {
+           disabled: DC,
+           onClick: lC,
+           children: bC("general:chooseFolder")
+         }), (0, LC.jsx)(aC.f, {
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L328` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L231) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L328)

```diff
-             LW("writing")
+             (0, KC.h)(cC.current)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L330-L356` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L233) · [Before (L330-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L330-L356)

```diff
-           children: EW("creatorModeration:askForReview")
-         }), ("writing" === PW || "sending" === PW) && (0, nW.jsxs)("div", {
-           className: "StudioTakedownBannerReview",
-           children: [(0, nW.jsx)(hW.b, {
-             useTextarea: !0,
-             placeholderText: EW("creatorModeration:reviewNotePlaceholder"),
-             maxLength: JW.F,
-             onValueChange: wW,
-             stopPropagation: !0
-           }), (0, nW.jsx)(sW.f, {
-             onClick: () => {
-               LW("sending"), ZW(null), jW.e.askForTakedownReview(NW, iW, cW.trim()).then((() => {
-                 LW("sent")
-               })).catch((WW => {
-                 console.error("Failed to ask for a takedown review", WW);
-                 const iW = null === WW || void 0 === WW ? void 0 : WW.errorMessageForUser;
- ... (11 more removed lines; see GitHub link above)
+           children: bC("general:chooseZip")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L360-L442` → after: `L237-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L237-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L237-L255) · [Before (L360-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L360-L442)

```diff
-     var oW = OW(1605),
-       dW = OW(5268),
-       eW = OW(3488);
-     const vW = ["1h", "24h", "7d", "30d"];
-     const gW = {
-         "1h": 60,
-         "24h": 1440,
-         "7d": 10080,
-         "30d": 43200
-       },
-       DW = {
-         minute: {
-           stepMinutes: 1,
-           untilMinutes: 20
-         },
-         fiveMinutes: {
- ... (67 more removed lines; see GitHub link above)
+   },
+   6157: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => QC,
+       d: () => EC,
+       f: () => rC,
+       g: () => RC
+     });
+     var oC = lC(81),
+       aC = lC(6160),
+       PC = lC(5380),
+       AC = lC(1621),
+       KC = lC(4426),
+       LC = lC(1214),
+       vC = lC.n(LC),
+       bC = lC(1607),
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L449-L451` → after: `L261-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L261-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L261-L265) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L449-L451)

```diff
-         disabled: EW = !1,
-         active: NW = !1,
-         small: PW = !1
+         checked: oC,
+         circleInfoText: aC,
+         className: KC,
+         disabled: LC,
+         note: bC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L453-L466` → after: `L267-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L267-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L267-L295) · [Before (L453-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L453-L466)

```diff
-       return (0, nW.jsx)(CW.f, {
-         tooltipInner: OW,
-         placement: "top",
-         delayShow: 0,
-         children: (0, nW.jsxs)(sW.Z, {
-           className: PW ? "StudioSmallIconButton" : void 0,
-           active: NW,
-           disabled: EW,
-           onClick: mW,
-           children: [(0, nW.jsx)(MW.c, {
-             name: iW
-           }), (0, nW.jsx)("span", {
-             className: "VisuallyHidden",
-             children: OW
+       return (0, kC.jsxs)("div", {
+         "aria-disabled": LC || void 0,
+         "data-pad-focusable": !0,
+         className: vC()("SettingBox CheckboxContainer", {
+           [KC]: KC,
+           SettingBoxDisabled: LC
+         }),
+         onClick: () => {
+           LC || lC(!oC)
+         },
+         children: [(0, kC.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, kC.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, kC.jsx)(PC.c, {
+               className: "SettingsCheckbox",
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L468` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L297-L300) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L468)

```diff
-         })
+         }), bC && (0, kC.jsx)("div", {
+           className: "SettingNote",
+           children: bC
+         })]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L475-L477` → after: `L306-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L306-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L306-L321) · [Before (L475-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L475-L477)

```diff
-         fileNameParts: iW,
-         getTable: OW,
-         disabled: mW = !1
+         name: DC,
+         onChange: lC,
+         min: aC,
+         max: PC,
+         step: KC,
+         initValue: LC,
+         circleInfoText: bC,
+         format: cC,
+         className: hC,
+         padStep: QC,
+         disabled: rC = !1,
+         selectableMax: yC,
+         cappedNote: iC,
+         note: RC,
+         onChangeComplete: EC,
+         labelAction: xC
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L479-L509` → after: `L323-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L323-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L323-L371) · [Before (L479-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L479-L509)

```diff
-       const {
-         t: EW
-       } = (0, lW.B)();
-       return (0, nW.jsx)(ti, {
-         small: !0,
-         icon: "download",
-         label: EW("Export Data"),
-         disabled: mW,
-         onClick: () => {
-           const WW = OW().map((WW => WW.map(Ni).join(","))).join("\r\n");
-           (0, wi.downloadBlob)(new Blob([`${Zi}${WW}`], {
-             type: "text/csv;charset=utf-8"
-           }), function(WW) {
-             const iW = WW.map(ci).filter((WW => "" !== WW)).join(" - ");
-             return `${""===iW?"export":iW}.csv`
-           }(iW))
- ... (15 more removed lines; see GitHub link above)
+       const [nC, wC] = (0, oC.useState)(LC), uC = (0, oC.useRef)(LC);
+       (0, oC.useEffect)((() => {
+         uC.current = LC, wC(LC)
+       }), [LC]);
+       const jC = void 0 !== yC && yC < PC,
+         SC = jC ? {
+           "--slider-selectable": (yC - aC) / (PC - aC)
+         } : void 0,
+         BC = jC && iC ? iC : RC,
+         sC = (0, kC.jsxs)("div", {
+           className: "SliderText",
+           children: [`${DC}: ${cC?cC(nC):nC}`, bC && (0, kC.jsx)(AC.d, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: bC
+           })]
+         });
+ ... (33 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L514-L520` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L377-L378) · [Before (L514-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L514-L520)

```diff
-       return new Date(WW).toLocaleTimeString(void 0, li)
-     }
-     var ji = OW(6007);
-     const Ui = 864e5;
- 
-     function ki(WW, iW) {
-       return "1d" === iW ? Ai(WW, !0) : `${Ai(WW)}, ${bi(WW)}`
+       var DC;
+       return (null !== (DC = String(CC).split(".")[1]) && void 0 !== DC ? DC : "").length
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L525-L528` → after: `L383-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L383-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L383-L398) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L525-L528)

```diff
-         point: iW,
-         label: OW,
-         formatValue: mW,
-         noDataLabel: EW
+         value: DC,
+         min: lC,
+         max: PC,
+         step: AC,
+         onChange: KC,
+         orientation: LC,
+         reverse: vC,
+         setIsChanging: bC,
+         tooltip: cC,
+         labels: QC,
+         handleLabel: rC,
+         format: XC,
+         onChangeStart: RC,
+         onChangeComplete: EC,
+         padStep: xC,
+         disabled: nC = !1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L530-L549` → after: `L400-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L400-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L400-L499) · [Before (L530-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L530-L549)

```diff
-       const {
-         t: NW
-       } = (0, lW.B)(), PW = WW => null === WW || void 0 === WW ? EW : mW(WW), LW = iW.comparisonBand;
-       return LW ? (0, nW.jsxs)(nW.Fragment, {
-         children: [(0, nW.jsx)("div", {
-           className: "StudioStatsChartTooltipSub SmallTextLight",
-           children: OW
-         }), (0, nW.jsxs)("div", {
-           className: "StudioStatsChartTooltipSub SmallTextLight",
-           children: [NW("studio:comparisonPercentile80"), ": ", PW(LW[1])]
-         }), (0, nW.jsxs)("div", {
-           className: "StudioStatsChartTooltipSub SmallTextLight",
-           children: [NW("studio:comparisonPercentile50"), ": ", PW(iW.comparisonValue)]
-         }), (0, nW.jsxs)("div", {
-           className: "StudioStatsChartTooltipSub SmallTextLight",
-           children: [NW("studio:comparisonPercentile20"), ": ", PW(LW[0])]
- ... (4 more removed lines; see GitHub link above)
+       const wC = (0, oC.useRef)(null),
+         uC = (0, oC.useRef)(null);
+       (0, oC.useLayoutEffect)((() => {
+         var CC, DC, lC;
+         const oC = null !== (CC = null === (DC = wC.current) || void 0 === DC ? void 0 : DC.querySelector(".rangeslider")) && void 0 !== CC ? CC : null;
+         null === oC || void 0 === oC || oC.setAttribute("data-pad-slider", ""), null === oC || void 0 === oC || oC.setAttribute("data-pad-focusable", ""), null === oC || void 0 === oC || null === (lC = oC.querySelector(".rangeslider__handle")) || void 0 === lC || lC.setAttribute( … [truncated]
+       }), []), (0, oC.useLayoutEffect)((() => {
+         var CC, DC;
+         nC ? null === (CC = uC.current) || void 0 === CC || CC.setAttribute("aria-disabled", "true") : null === (DC = uC.current) || void 0 === DC || DC.removeAttribute("aria-disabled")
+       }), [nC]);
+       const jC = Math.max(iC(AC), iC(lC)),
+         SC = CC => {
+           if (CC >= PC) return PC;
+           if (CC <= lC) return lC;
+           const DC = Number((Math.round((CC - lC) / AC) * AC + lC).toFixed(jC));
+           return Math.min(PC, Math.max(lC, DC))
+ ... (84 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L552-L559` → after: `L502-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L502-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L502-L511) · [Before (L552-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L552-L559)

```diff
- 
-     function Mi(WW, iW, OW) {
-       return OW ? [`${iW}: ${WW("studio:comparisonPercentile20")}`, `${iW}: ${WW("studio:comparisonPercentile50")}`, `${iW}: ${WW("studio:comparisonPercentile80")}`] : [iW]
-     }
- 
-     function Ki(WW, iW) {
-       var OW, mW, EW, NW, PW, LW;
-       return iW ? [null !== (OW = null === (mW = WW.comparisonBand) || void 0 === mW ? void 0 : mW[0]) && void 0 !== OW ? OW : null, null !== (EW = WW.comparisonValue) && void 0 !== EW ? EW : null, null !== (NW = null === (PW = WW.comparisonBand) || void 0 === PW ? void 0 : PW[1] … [truncated]
+     async function RC() {
+       const CC = bC.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await CC.getResult() && (0, cC.reloadBloxd)()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L567-L572` → after: `L517-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L517-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L517-L520) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L567-L572)

```diff
-         interval: EW,
-         formatValue: NW,
-         noDataLabel: PW,
-         comparisonLabel: LW,
-         showValue: cW = !0,
-         lines: wW
+         options: lC,
+         value: oC,
+         onChange: aC,
+         circleInfoText: PC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L577-L600` → after: `L523-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L523-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L523-L534) · [Before (L577-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L577-L600)

```diff
-         className: "StudioStatsChartTooltip",
-         children: [(0, nW.jsx)("div", {
-           className: "StudioStatsChartTooltipTitle SmallTextLight",
-           children: ki(mW, EW)
-         }), cW && (0, nW.jsx)("div", {
-           className: "StudioStatsChartTooltipValue",
-           children: null === tW.value ? PW : NW(tW.value)
-         }), null === wW || void 0 === wW ? void 0 : wW.map(((WW, iW) => {
-           var OW;
-           const mW = null === (OW = tW.lineValues) || void 0 === OW ? void 0 : OW[iW];
-           return (0, nW.jsxs)("div", {
-             className: "StudioStatsChartTooltipLine SmallTextLight",
-             children: [(0, nW.jsx)("span", {
-               className: "StudioStatsChartTooltipLineSwatch",
-               style: {
-                 backgroundColor: WW.colour
- ... (8 more removed lines; see GitHub link above)
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, kC.jsxs)("div", {
+           className: "SliderText",
+           children: [DC, PC && (0, kC.jsx)(AC.d, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: PC
+           })]
+         }), (0, kC.jsx)(KC.b, {
+           ariaLabel: DC,
+           options: lC,
+           value: oC,
+           onChange: aC
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L604-L618` → after: `L538-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L538-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L538-L556) · [Before (L604-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L604-L618)

```diff
-     const Yi = .6;
- 
-     function yi(WW, iW, OW, mW) {
-       if (!WW || 0 === OW.length || mW <= 0) return null;
-       const EW = "1d" === iW ? function(WW) {
-           const iW = new Date(WW);
-           return iW.setUTCHours(0, 0, 0, 0), iW.getTime()
-         }(WW.dateMs) : WW.dateMs,
-         NW = (EW - OW[0].dateMs) / mW;
-       return NW < 0 || NW > 1 ? null : {
-         dateMs: EW,
-         label: WW.label,
-         alignLeft: NW > Yi
-       }
-     }
+   },
+   6152: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => yC,
+       e: () => iC
+     });
+     var oC = lC(4603),
+       aC = lC(2479),
+       PC = lC(81),
+       AC = lC(1214),
+       KC = lC.n(AC),
+       LC = lC(1572),
+       vC = lC(4595),
+       bC = lC(1607),
+       cC = lC(6157),
+       hC = lC(6183),
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L622-L624` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L561) · [Before (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L622-L624)

```diff
-         viewBox: iW,
-         text: OW,
-         alignLeft: mW
+         setApplySettingsCallback: lC
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L626-L641` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L563) · [Before (L626-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L626-L641)

```diff
-       return void 0 === (null === iW || void 0 === iW ? void 0 : iW.x) || void 0 === iW.y ? null : (0, nW.jsx)("text", {
-         className: "StudioStatsChartMarkerLabel",
-         x: iW.x + (mW ? -5 : 5),
-         y: iW.y + 10,
-         textAnchor: mW ? "end" : "start",
-         children: OW
-       })
-     }
- 
-     function Ji(WW) {
-       const iW = new Set;
-       return WW.forEach(((OW, mW) => {
-         if (null === OW) return;
-         [WW[mW - 1], WW[mW + 1]].some((WW => void 0 !== WW && null !== WW)) || iW.add(mW)
-       })), iW
-     }
+       const [, AC] = (0, PC.useReducer)((CC => CC + 1), 0), KC = (0, PC.useRef)(!1), LC = (0, PC.useRef)(null);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L643-L710` → after: `L565-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L565-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L565-L612) · [Before (L643-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L643-L710)

```diff
-     function Hi(WW) {
-       let {
-         swatchClassName: iW,
-         colour: OW,
-         isFill: mW,
-         label: EW,
-         mH: NW
-       } = WW;
-       const {
-         t: LW
-       } = (0, lW.B)();
-       return (0, nW.jsxs)("span", {
-         className: "StudioStatsChartLegendEntry",
-         children: [(0, nW.jsx)("span", {
-           className: PW()("StudioStatsChartLegendSwatch", iW),
-           style: mW ? {
- ... (52 more removed lines; see GitHub link above)
+       function yC(CC, DC) {
+         vC.e.setFromJson(CC, "player");
+         const oC = vC.e.saveTexturePack();
+         if (kC.I) {
+           const CC = vC.e.toJson();
+           oC.then((DC => {
+             DC && (0, QC.b)(CC)
+           }))
+         } else KC.current ||= DC, LC.current !== vC.e.getId() || vC.e.getId() === aC.p.CUSTOM && KC.current ? lC((() => cC.g)) : lC(null);
+         AC()
+       }
+       async function XC(CC) {
+         if (vC.e.getId() !== CC.metaData.id) {
+           if (vC.e.getId() === aC.p.CUSTOM && vC.e.getFromFolderName()) {
+             const CC = bC.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+ ... (32 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L712-L717` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L614) · [Before (L712-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L712-L717)

```diff
-         }), void 0 !== mW && !EW && (0, nW.jsx)(Hi, {
-           swatchClassName: "StudioStatsChartLegendSwatchComparison",
-           colour: Oi.comparison,
-           isFill: !1,
-           label: mW
-         })]
+         })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L743-L799` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L621-L623) · [Before (L743-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L743-L799)

```diff
-         className: PW()("StudioStatsChart", xW),
-         children: [(0, nW.jsxs)("div", {
-           className: "StudioStatsChartHeader",
-           children: [(0, nW.jsxs)("div", {
-             className: "StudioStatsChartTitle",
-             children: [iW, (0, nW.jsx)(CW.d, {
-               hoverInfo: OW,
-               placement: "top"
-             })]
-           }), void 0 !== LW && (0, nW.jsx)("div", {
-             className: "StudioStatsChartHeaderActions",
-             children: LW
-           })]
-         }), void 0 !== cW && (0, nW.jsx)("div", {
-           className: "StudioStatsChartFilters",
-           children: cW
- ... (41 more removed lines; see GitHub link above)
+         isSelected: lC,
+         setSelected: AC,
+         disabled: vC = !1
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L801-L816` → after: `L625-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L625-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L625-L627) · [Before (L801-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L801-L816)

```diff
-       const {
-         t: UW
-       } = (0, lW.B)(), kW = null !== bW && void 0 !== bW ? bW : [], sW = NW.filter((WW => null !== WW.value)).length, MW = kW.some((WW => WW.values.some((WW => null !== WW)))), KW = void 0 !== ZW && NW.some((WW => null !== WW.comparisonValue && void 0 !== WW.comparisonValue)), SW … [truncated]
-         const OW = iW.values.map(((WW, iW) => {
-           var OW, mW;
-           return {
-             dateMs: null !== (OW = null === (mW = NW[iW]) || void 0 === mW ? void 0 : mW.dateMs) && void 0 !== OW ? OW : 0,
-             value: WW
-           }
-         }));
-         return Math.max(WW, (0, ji.K)(OW, cW, AW))
-       }), (0, ji.K)(NW, cW, AW));
-       let hW = NW;
-       kW.length > 0 && (hW = NW.map(((WW, iW) => ({
-         ...WW,
-         lineValues: kW.map((WW => {
+       const [bC, cC] = (0, PC.useState)(!0), [hC, kC] = (0, PC.useState)(""), [QC, yC] = (0, PC.useState)(""), [iC, XC] = (0, PC.useState)(""), RC = (0, PC.useRef)({});
+       return (0, PC.useEffect)((() => {
+         (0, oC.j)(DC).then((CC => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L818-L826` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L629-L631) · [Before (L818-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L818-L826)

```diff
-           return null !== (OW = WW.values[iW]) && void 0 !== OW ? OW : null
-         }))
-       }))));
-       const HW = function(WW, iW, OW, mW) {
-         const EW = (null !== WW && void 0 !== WW ? WW : []).map((WW => yi(WW, iW, OW, mW))).filter((WW => null !== WW)),
-           NW = new Set;
-         return EW.filter((WW => {
-           const iW = `${WW.dateMs}-${WW.label}`;
-           return !NW.has(iW) && (NW.add(iW), !0)
+           CC && (RC.current = CC, cC(!1), kC(RC.current.metaData.name), yC(RC.current.metaData.author), XC(null !== (DC = RC.current.metaData.previewImage) && void 0 !== DC ? DC : ""))
+         })).catch((CC => {
+           console.warn(`Failed to fetch texture pack ${DC}`, CC)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L828-L1046` → after: `L633-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L633-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L633-L647) · [Before (L828-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L828-L1046)

```diff
-       }(tW, PW, NW, TW);
-       let uW;
-       kW.length > 0 ? uW = (0, nW.jsx)(ni, {
-         seriesLabel: sW > 0 ? xW : void 0,
-         seriesColour: LW,
-         comparisonLabel: KW ? ZW : void 0,
-         comparisonIsBand: SW,
-         lines: kW
-       }) : KW && void 0 !== xW && (uW = (0, nW.jsx)(ni, {
-         seriesLabel: xW,
-         seriesColour: LW,
-         comparisonLabel: ZW,
-         comparisonIsBand: SW
-       }));
-       const oW = {
-         fileNameParts: [iW],
- ... (203 more removed lines; see GitHub link above)
+       }), [DC]), (0, rC.jsxs)("div", {
+         "data-pad-focusable": !0,
+         "aria-disabled": vC || void 0,
+         className: KC()("TexturePack", {
+           Selected: lC,
+           Custom: DC === aC.p.CUSTOM,
+           Disabled: vC
+         }),
+         onClick: () => {
+           bC || vC || AC(RC.current)
+         },
+         children: [(0, rC.jsx)("div", {
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: iC ? `url(${iC})` : void 0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1048-L1072` → after: `L649-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L649-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L649-L653) · [Before (L1048-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1048-L1072)

```diff
-           return `${WW.slice(0,mW)}\u2026`
-         }(WW, Ci, OW))),
-         NW = Math.max(0, ...Ri(EW, OW));
-       return {
-         rotated: !0,
-         texts: EW,
-         xAxisHeight: Math.max(Di, vi + gi + NW + Xi)
-       }
-     }
- 
-     function Ii(WW) {
-       var iW, OW;
-       let {
-         x: mW = 0,
-         y: EW = 0,
-         index: NW = 0,
- ... (9 more removed lines; see GitHub link above)
+         }), bC && (0, rC.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, rC.jsx)(LC.e, {})
+         }), !bC && hC && (0, rC.jsx)("div", {
+           className: "TexturePackName",
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1074-L1094` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L655-L658) · [Before (L1074-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1074-L1094)

```diff
-         }) : null;
-       return LW.rotated ? (0, nW.jsx)("g", {
-         transform: `translate(${mW},${EW})`,
-         children: (0, nW.jsxs)("text", {
-           transform: "rotate(-90)",
-           textAnchor: "end",
-           dominantBaseline: "central",
-           fontSize: ei,
-           fontWeight: xW,
-           fill: PW,
-           children: [lW, tW]
-         })
-       }) : (0, nW.jsxs)("text", {
-         x: mW,
-         y: EW,
-         dy: "0.71em",
- ... (5 more removed lines; see GitHub link above)
+         }), !bC && QC && (0, rC.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: QC
+         })]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1098-L1198` → after: `L671-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L671-L675) · [Before (L1098-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1098-L1198)

```diff
-     function ai(WW) {
-       var iW, OW;
-       let {
-         points: EW,
-         colour: NW,
-         formatValue: PW,
-         allowDecimals: LW,
-         yAxisWidth: cW,
-         yAxisTicks: wW,
-         openedLabel: tW,
-         openedId: ZW
-       } = WW;
-       const xW = (0, mW.useRef)(null),
-         [lW, AW] = (0, mW.useState)(null),
-         bW = (0, mW.useCallback)((() => {
-           const WW = xW.current;
- ... (85 more removed lines; see GitHub link above)
+     function PC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const oC = {};
+       for (const aC in lC) oC[aC] = `\0${aC}\0`;
+       return CC(DC, oC).replace(/\0(\w+)\0/g, ((CC, DC) => lC[DC]))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1202-L1218` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L679) · [Before (L1202-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1202-L1218)

```diff
-       let {
-         active: iW,
-         payload: OW,
-         formatValue: mW
-       } = WW;
-       if (!iW || !OW || 0 === OW.length) return null;
-       const EW = OW[0].payload;
-       return (0, nW.jsxs)("div", {
-         className: "StudioStatsChartTooltip",
-         children: [(0, nW.jsx)("div", {
-           className: "StudioStatsChartTooltipTitle SmallTextLight",
-           children: EW.label
-         }), (0, nW.jsx)("div", {
-           className: "StudioStatsChartTooltipValue",
-           children: mW(EW.value)
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return null === CC.file ? null : CC.line > 0 ? `${CC.file}:${CC.line}` : CC.file
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1222-L1227` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L683-L686) · [Before (L1222-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1222-L1227)

```diff
-       if (!(WW.target instanceof Element)) return;
-       const iW = WW.target.closest(".Dropdown-root");
-       if (!(iW instanceof HTMLElement)) return;
-       let OW = 0;
-       const mW = iW.closest(".StudioStatsChart");
-       null !== mW && (OW = mW.getBoundingClientRect().left + parseFloat(getComputedStyle(mW).paddingLeft)), iW.style.setProperty("--studio-filter-menu-max-width", iW.getBoundingClientRect().right - OW + "px")
+       const DC = new Map(CC.map((CC => [LC(CC).join("."), CC])));
+       if (0 === DC.size) return [];
+       const lC = bC([...DC.values()]);
+       return 0 === lC[0].length ? [] : lC
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1231-L1239` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L690) · [Before (L1231-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1231-L1239)

```diff
-       let {
-         children: iW
-       } = WW;
-       return (0, nW.jsx)("div", {
-         className: "StudioStatsBarChartFilters",
-         onMouseDownCapture: zi,
-         onTouchEndCapture: zi,
-         children: iW
-       })
+       return aC.map((DC => DC(CC)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1243-L1412` → after: `L695-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L695-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L695-L705) · [Before (L1243-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1243-L1412)

```diff
-       let {
-         title: iW,
-         hoverInfo: OW,
-         anchorId: EW,
-         status: NW,
-         filters: PW,
-         data: LW,
-         colour: cW,
-         formatValue: wW,
-         allowDecimals: tW = !1,
-         pickedValues: ZW,
-         onPickedValuesChange: xW,
-         openedLabel: AW = null,
-         openedId: bW = 0
-       } = WW;
-       const {
- ... (154 more removed lines; see GitHub link above)
+       const DC = aC.map((DC => new Set(CC.map(DC)))),
+         lC = DC.reduce(((CC, DC) => CC * DC.size), 1),
+         oC = DC.every(((CC, DC) => 1 === CC.size || CC.size === vC[DC]));
+       if (lC === CC.length && oC) return [aC.filter(((CC, lC) => 1 === DC[lC].size)).map((DC => DC(CC[0])))];
+       let PC = null;
+       for (let AC = 0; AC < aC.length; AC++) {
+         if (1 === DC[AC].size) continue;
+         const lC = cC(CC, aC[AC]).flatMap(bC);
+         (null === PC || lC.length < PC.length) && (PC = lC)
+       }
+       return PC
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1425-L1481` → after: `L710-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L710-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L710-L715) · [Before (L1425-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1425-L1481)

```diff
-       return null === WW || void 0 === WW || WW.points.forEach((WW => {
-         iW.set(WW.minute, WW)
-       })), iW
-     }
- 
-     function NO(WW) {
-       let {
-         active: iW,
-         payload: OW,
-         maxBucketMinute: mW,
-         totalSessions: EW,
-         comparisonLabel: NW,
-         clickable: PW,
-         lines: LW
-       } = WW;
-       const {
- ... (41 more removed lines; see GitHub link above)
+       for (const aC of CC) {
+         var oC;
+         const CC = DC(aC);
+         lC.set(CC, [...null !== (oC = lC.get(CC)) && void 0 !== oC ? oC : [], aC])
+       }
+       return [...lC.values()]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1483-L1509` → after: `L717-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L717-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L717-L725) · [Before (L1483-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1483-L1509)

```diff
- 
-     function PO(WW) {
-       var iW, OW;
-       let {
-         title: EW,
-         hoverInfo: NW,
-         anchorId: PW,
-         status: LW,
-         curve: cW,
-         headerActions: wW,
-         comparisonCurve: tW,
-         comparisonLabel: ZW,
-         seriesLabel: xW,
-         onMinuteClick: AW,
-         verticalLabelFilters: bW = [],
-         verticalLabels: jW = [],
- ... (11 more removed lines; see GitHub link above)
+   },
+   6174: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       g: () => AC
+     });
+     var oC = lC(81);
+     const aC = new WeakMap,
+       PC = CC => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1511-L1627` → after: `L727-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L727-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L727-L737) · [Before (L1511-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1511-L1627)

```diff
-         return function(WW, iW) {
-           var OW;
-           const mW = WW.find((WW => WW.value === iW));
-           return null !== (OW = null !== mW && void 0 !== mW ? mW : WW[0]) && void 0 !== OW ? OW : null
-         }(WW, null !== (OW = MW[iW]) && void 0 !== OW ? OW : null)
-       })), TW = [];
-       for (const mW of yW) null !== mW && TW.push(mW.value);
-       const JW = TW.length === yW.length ? function(WW, iW) {
-         let OW = WW;
-         for (const mW of iW) {
-           if (void 0 === OW) return [];
-           if (Array.isArray(OW)) return console.warn(`StudioDropoffChart got ${iW.length} filters for vertical labels nested less deeply`), [];
-           OW = OW[mW]
-         }
-         return void 0 === OW ? [] : Array.isArray(OW) ? OW : (console.warn(`StudioDropoffChart got ${iW.length} filters for vertical labels nested more deeply`), [])
-       }(jW, TW) : [];
- ... (101 more removed lines; see GitHub link above)
+         const lC = CC.closest("[data-pad-slider]");
+         return lC && null !== (DC = aC.get(lC)) && void 0 !== DC ? DC : null
+       },
+       AC = (CC, DC) => {
+         const lC = (0, oC.useRef)(DC);
+         lC.current = DC, (0, oC.useEffect)((() => {
+           if (CC.current) return ((CC, DC) => (aC.set(CC, DC), () => {
+             aC.get(CC) === DC && aC.delete(CC)
+           }))(CC.current, {
+             adjust: CC => {
+               lC.current.adjust(CC)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1629-L1635` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L739-L740) · [Before (L1629-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1629-L1635)

```diff
-             onClick: void 0 === AW ? void 0 : WW => {
-               var iW, OW;
-               const mW = null === WW || void 0 === WW || null === (iW = WW.activePayload) || void 0 === iW || null === (OW = iW[0]) || void 0 === OW ? void 0 : OW.payload;
-               void 0 !== mW && (window.matchMedia("(pointer: coarse)").matches && SW.current !== mW.minute ? SW.current = mW.minute : AW({
-                 minute: mW.minute,
-                 orLonger: mW.minute >= oW
-               }))
+             setFraction: CC => {
+               lC.current.setFraction(CC)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1637-L1736` → after: `L742-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L742-L744) · [Before (L1637-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1637-L1736)

```diff
-             children: [(0, nW.jsx)(qW.d, {
-               stroke: Oi.grid,
-               strokeOpacity: .3,
-               strokeDasharray: "3 3",
-               vertical: !1
-             }), (0, nW.jsx)(RW.c, {
-               dataKey: "minute",
-               type: "number",
-               domain: [0, oW],
-               tickFormatter: WW => (0, ji.y)(WW, oW),
-               stroke: Oi.axis,
-               hZ: {
-                 fontSize: 11
-               },
-               minTickGap: 24
-             }), (0, nW.jsx)(GW.e, {
- ... (84 more removed lines; see GitHub link above)
+             endDrag: () => {
+               lC.current.endDrag()
+             }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1738-L1739` → after: `L746-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L746-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L746-L763) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1738-L1739)

```diff
-         })
-       })
+         }), [CC])
+       }
+   },
+   6198: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC.k,
+       g: () => aC,
+       i: () => oC.u
+     });
+     var oC = lC(6206);
+     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
+       strict: CC,
+       program: DC
+     })))))
+   },
+   6228: (CC, DC, lC) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1743` → after: `L767-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L767-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L767-L772) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1743)

```diff
-       return "customGamePercentiles" === WW.type || "customGamePercentiles" === iW.type ? WW.type === iW.type : WW.gameAnalyticsId === iW.gameAnalyticsId
+       if (CC === DC) return !0;
+       if ("object" !== typeof CC || "object" !== typeof DC || null === CC || null === DC || Array.isArray(CC) !== Array.isArray(DC)) return !1;
+       const lC = CC,
+         oC = DC,
+         PC = Object.keys(lC);
+       return PC.length === Object.keys(oC).length && PC.every((CC => Object.prototype.hasOwnProperty.call(oC, CC) && aC(lC[CC], oC[CC])))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1747-L1750` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L788-L789) · [Before (L1747-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1747-L1750)

```diff
-       return {
-         p20: null,
-         p50: WW,
-         p80: null
+       PC = {
+         pack: CC.metaData.id === oC.b ? null : CC
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1761-L1777` → after: `L794-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L794-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L794-L813) · [Before (L1761-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1761-L1777)

```diff
-       const iW = (0, ji.S)(WW.rankingWindow),
-         OW = WW.sessionDurationHistogram ? (0, ji.Z)(WW.sessionDurationHistogram.sessionCounts, WW.sessionDurationHistogram.maxBucketMinute) : null;
-       return {
-         endDay: WW.endDay,
-         kind: "game",
-         points: (0, ji.bb)(WW).map(xO),
-         ranking: {
-           avgDailyPlays: cO(iW.avgDailyPlays),
-           avgSessionMs: cO(iW.avgSessionMs),
-           sessionsPerPlayer: cO(iW.sessionsPerPlayer)
-         },
-         dropoffCurve: null === OW ? null : {
-           maxBucketMinute: OW.maxBucketMinute,
-           survivalPercents: OW.points.map((WW => cO(WW.percent)))
-         },
-         scope: null
- ... (1 more removed lines; see GitHub link above)
+       return !(null === PC || !(0, aC.e)(PC.pack, CC)) && (PC = null, !0)
+     }
+   },
+   6206: (CC, DC, lC) => {
+     lC.d(DC, {
+       A: () => bC,
+       B: () => hC,
+       e: () => KC,
+       i: () => AC,
+       k: () => oC,
+       m: () => rC,
+       q: () => cC,
+       u: () => aC,
+       w: () => PC,
+       x: () => vC
+     });
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1781-L1787` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L817) · [Before (L1781-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1781-L1787)

```diff
-       return {
-         dateMs: WW.dateMs,
-         plays: cO(WW.plays),
-         uniquePlayers: cO(WW.uniquePlayers),
-         avgSessionMs: cO(WW.avgSessionMs),
-         sessionsPerPlayer: cO(WW.sessionsPerPlayer)
-       }
+       return [...CC.features]
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1791-L1814` → after: `L824-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L824-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L824-L831) · [Before (L1791-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1791-L1814)

```diff
-       const iW = WW.plays.data.length,
-         OW = Date.parse(`${WW.endDay}T00:00:00Z`),
-         mW = WW.plays.data.map(((mW, EW) => ({
-           dateMs: OW - (iW - 1 - EW) * tO,
-           plays: mW,
-           uniquePlayers: WW.uniquePlayers.data[EW],
-           avgSessionMs: WW.sessionMs.data[EW],
-           sessionsPerPlayer: WW.rankingWindow.sessionsPerPlayer
-         }))),
-         EW = WW.dropoffCurve;
-       return {
-         endDay: WW.endDay,
-         kind: "percentiles",
-         points: mW,
-         ranking: {
-           avgDailyPlays: WW.rankingWindow.dailyPlays,
- ... (8 more removed lines; see GitHub link above)
+       if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
+       const DC = [];
+       for (const [lC, oC] of Object.entries(CC)) {
+         if ("string" !== typeof oC) return `${lC} isn't text.`;
+         DC.push({
+           path: lC,
+           source: oC
+         })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1819-L1823` → after: `L852-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L852-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L852-L858) · [Before (L1819-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1819-L1823)

```diff
-       const iW = (0, ji.c)(WW.ccu.data.length, WW);
-       return WW.ccu.data.map(((WW, OW) => ({
-         dateMs: iW[OW],
-         band: WW
-       })))
+       const DC = {};
+       for (const lC of CC) DC[lC.path] = lC.source;
+       return DC
+     }
+ 
+     function cC(CC, DC) {
+       return CC < DC ? -1 : CC > DC ? 1 : 0
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1827-L1831` → after: `L862-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L862-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L862-L868) · [Before (L1827-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1827-L1831)

```diff
-       const iW = (0, ji.c)(WW.ccu.data.length, WW);
-       return WW.ccu.data.map(((WW, OW) => ({
-         dateMs: iW[OW],
-         band: cO(WW)
-       })))
+       const DC = new TextEncoder;
+       let lC = 0;
+       for (const {
+           source: oC
+         }
+         of CC) lC += DC.encode(oC).byteLength;
+       return lC
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1835` → after: `L872-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L872-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L872-L875) · [Before (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1835)

```diff
-       return null === WW.p20 || null === WW.p80 ? null : [WW.p20, WW.p80]
+       if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
+       if (CC.length > LC) return `A file path is over ${LC} characters.`;
+       if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
+       return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1839` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L880) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1839)

```diff
-       if (null === iW) return WW;
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L1841-L2351` → after: `L882-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L882-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L882-L887) · [Before (L1841-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L1841-L2351)

```diff
-       for (const mW of iW) OW.set(mW.dateMs, mW.band);
-       return WW.map((WW => {
-         var iW;
-         const mW = OW.get(WW.dateMs);
-         return {
-           ...WW,
-           comparisonValue: null !== (iW = null === mW || void 0 === mW ? void 0 : mW.p50) && void 0 !== iW ? iW : null,
-           comparisonBand: void 0 === mW ? null : jO(mW)
-         }
-       }))
-     }
- 
-     function kO(WW, iW, OW) {
-       return null === WW ? null : WW.points.slice(Math.max(0, WW.points.length - iW)).map((WW => ({
-         dateMs: WW.dateMs,
-         band: WW[OW]
- ... (495 more removed lines; see GitHub link above)
+       DC.forEach(((CC, DC) => {
+         let {
+           numAnimStates: lC,
+           animStartIdx: aC
+         } = CC;
+         for (let PC = 1; PC < lC; PC++) oC.set(aC + PC - 1, DC)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2353-L2359` → after: `L889-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L889-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L889-L900) · [Before (L2353-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L2353-L2359)

```diff
-       const ki = (WW, iW, OW) => {
-           if (null !== iW && null !== iW.p50) return {
-             label: Ai,
-             formattedValue: OW(iW.p50),
-             placement: KO(WW, iW),
-             change: (0, ji.D)(WW, iW.p50)
-           }
+       const aC = Object.entries(CC),
+         PC = new Map;
+       for (const [rC, yC] of aC) {
+         const CC = QC.exec(rC);
+         "1" === CC?.[2] && PC.set(CC[1], yC + 1)
+       }
+       const AC = CC => {
+           const DC = QC.exec(CC);
+           return DC && PC.has(DC[1]) ? {
+             root: DC[1],
+             rotation: Number(DC[2]) - 1
+           } : null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2362-L2631` → after: `L907-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L907-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L907-L938) · [Before (L2362-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L2362-L2631)

```diff
-           var OW, mW;
-           return ki(null !== (OW = null === QW || void 0 === QW ? void 0 : QW[WW]) && void 0 !== OW ? OW : null, null !== (mW = null === RW || void 0 === RW ? void 0 : RW.ranking[WW]) && void 0 !== mW ? mW : null, iW)
-         };
-       return (0, nW.jsx)("div", {
-         className: "StudioMetricsTab AnimFadeIn",
-         children: (0, nW.jsxs)("div", {
-           className: "StudioMetricsTabBody",
-           children: [(0, nW.jsx)(CO, {
-             title: YW("studio:sectionCurrentPlayers"),
-             id: TO.currentPlayers,
-             children: (0, nW.jsx)("div", {
-               className: "StudioMetricsCharts",
-               children: (0, nW.jsx)(oi, {
-                 title: YW("studio:chartCcu"),
-                 anchorId: TO.playersOverTime,
-                 hoverInfo: YW("studio:chartCcuInfo"),
- ... (254 more removed lines; see GitHub link above)
+           const oC = CC.replace(/_?0$/, "");
+           return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
+         },
+         vC = new Map;
+       for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
+       const bC = aC.reduce(((CC, DC) => {
+           let [, lC] = DC;
+           return Math.max(CC, lC + 1)
+         }), 0),
+         cC = Array.from({
+           length: bC
+         }, ((CC, DC) => ({
+           id: DC + 1,
+           rotation: 0
+         }))),
+         hC = new Map,
+ ... (16 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2634-L2684` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L958-L961) · [Before (L2634-L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L2634-L2684)

```diff
-       return OW
-     }
- 
-     function zO(WW) {
-       const iW = 6e4 * WW.bucketMinutes,
-         OW = Math.round(gW[WW.period] / WW.bucketMinutes);
-       return Array.from({
-         length: OW
-       }, ((mW, EW) => ({
-         minuteMs: WW.eventCountEndBucketMs - (OW - 1 - EW) * iW,
-         eventCount: 0
-       })))
-     }
- 
-     function FO(WW, iW) {
-       let {
- ... (35 more removed lines; see GitHub link above)
+       for (const QC of hC.keys()) kC.delete(QC);
+       for (const [QC, rC] of lC) {
+         const CC = hC.get(rC);
+         void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2686-L2751` → after: `L963-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L963-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L963-L968) · [Before (L2686-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L2686-L2751)

```diff
-     }
- 
-     function QO(WW, iW, OW, EW) {
-       const [NW, PW] = (0, mW.useState)({
-         status: "loading"
-       });
-       return (0, mW.useEffect)((() => {
-         if (!OW) return;
-         let iW = !1;
-         return PW({
-           status: "loading"
-         }), WW().then((WW => {
-           iW || PW({
-             status: "loaded",
-             data: WW
-           })
- ... (50 more removed lines; see GitHub link above)
+       return {
+         named: [...hC].sort(((CC, DC) => {
+           let [lC] = CC, [oC] = DC;
+           return lC < oC ? -1 : lC > oC ? 1 : 0
+         })).map((CC => {
+           let [DC, lC] = CC;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2753-L3354` → after: `L970-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L970-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L970-L971) · [Before (L2753-L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L2753-L3354)

```diff
-             events: OW,
-             positions: Om(WW.distinctPositions, aO.maxGameDistinctPositions)
-           }
-         }(cW.data),
-         tW = [{
-           key: "events",
-           level: wW.events
-         }, {
-           key: "positions",
-           level: wW.positions
-         }].filter((WW => {
-           let {
-             level: iW
-           } = WW;
-           return null !== iW
-         }));
- ... (586 more removed lines; see GitHub link above)
+             name: DC,
+             id: lC
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L3357-L32294` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L974-L975) · [Before (L3357-L32294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L3357-L32294)

```diff
-         EW = WW => JSON.stringify([WW.fromKey, WW.toKey]),
-         NW = new Map(WW.edges.map((WW => [EW(WW), WW]))),
-         PW = iW.edges.map((mW => {
-           var PW;
-           const LW = null !== (PW = NW.get(EW(mW))) && void 0 !== PW ? PW : function(WW, iW, OW) {
-               var mW, EW;
-               const NW = iW.nodesByKey.get(WW.fromKey),
-                 PW = iW.nodesByKey.get(WW.toKey),
-                 LW = null !== (mW = OW.nodesByKey.get(WW.fromKey)) && void 0 !== mW ? mW : NW,
-                 cW = null !== (EW = OW.nodesByKey.get(WW.toKey)) && void 0 !== EW ? EW : PW,
-                 wW = LW.centreX + LW.width / 2,
-                 tW = LW.centreY + WW.runs[0].y - NW.centreY,
-                 ZW = cW.centreX - cW.width / 2,
-                 xW = cW.centreY + WW.tipY - PW.centreY;
-               return {
-                 ...WW,
- ... (28922 more removed lines; see GitHub link above)
+         aliases: [...kC.values()],
+         layers: cC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (117 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L4)

```diff
-   5693: (WW, iW, OW) => {
+   7703: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L6-L8)

```diff
-       d: () => ZW,
-       e: () => tW,
-       f: () => xW
+       b: () => XC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L10-L12` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L8-L16) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L10-L12)

```diff
-     OW(5701);
-     var mW = OW(1172),
-       EW = OW(1089),
+     var oC = lC(81),
+       aC = lC(1700),
+       PC = lC(1750),
+       AC = lC(5021),
+       KC = lC(1228),
+       LC = lC(1572),
+       vC = lC(1621),
+       bC = lC(1581),
+       cC = lC(1214),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L14-L17` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L18-L19) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L14-L17)

```diff
-       PW = OW(1434),
-       LW = (OW(62), OW(5041)),
-       cW = OW(1391),
-       wW = OW(1283);
+       kC = lC(7697),
+       QC = lC(1431);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21-L26` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L23-L24) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L21-L26)

```diff
-         children: iW,
-         label: OW,
-         className: EW,
-         circleInfoText: LW,
-         disabled: tW,
-         onLabelClick: ZW
+         info: DC,
+         className: lC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29-L38` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L27-L29) · [Before (L29-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L29-L38)

```diff
-         t: xW
-       } = (0, mW.B)(), lW = (0, wW.jsxs)("div", {
-         className: NW()("Label", {
-           ClickableLabel: void 0 !== ZW
-         }),
-         onClick: ZW,
-         children: [xW(OW), LW && (0, wW.jsx)(cW.c, {
-           name: "circle-info"
-         })]
-       });
+         statusText: oC,
+         rowText: aC
+       } = (0, kC.g)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L40-L50` → after: `L31-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31-L62) · [Before (L40-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L40-L50)

```diff
-         className: NW()("LabeledInput", {
-           [EW]: EW,
-           DisabledLabelInput: tW
-         }),
-         children: [LW && (0, wW.jsx)(PW.f, {
-           tooltipInner: (0, wW.jsx)("div", {
-             className: "LabeledInputTooltip",
-             children: xW(LW)
-           }),
-           children: lW
-         }), !LW && lW, iW]
+         className: hC()("GameApprovalInfoDetails", lC),
+         children: [(0, QC.jsxs)("div", {
+           className: hC()("GameApprovalInfoSummary", DC.overallPassed ? "Passed" : "Failed"),
+           children: [(0, QC.jsx)(bC.b, {
+             name: DC.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, QC.jsx)("span", {
+             children: oC(DC.status)
+           })]
+         }), DC.rows.length > 0 && (0, QC.jsx)("div", {
+           className: "GameApprovalInfoRows",
+           children: DC.rows.map((CC => {
+             const {
+               label: DC,
+               value: lC
+             } = aC(CC);
+             return (0, QC.jsxs)("div", {
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L55-L73` → after: `L69-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L69-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L69-L75) · [Before (L55-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L55-L73)

```diff
-       let {
-         checked: iW,
-         setChecked: OW,
-         disabled: mW = !1
-       } = WW;
-       return (0, wW.jsx)("div", {
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": mW || void 0,
-         onClick: WW => {
-           mW || OW(!iW)
-         },
-         children: (0, wW.jsx)(LW.e, {
-           checked: iW,
-           onChange: WW => {
-             OW(WW.target.checked)
- ... (3 more removed lines; see GitHub link above)
+       iC.NotificationProvider.showCustomPopup({
+         body: () => (0, QC.jsx)(RC, {
+           ...CC
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L79-L81` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L81-L83) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L79-L81)

```diff
-         checked: iW,
-         setChecked: OW,
-         disabled: mW
+         schematicId: DC,
+         canOverride: lC,
+         onApprovalChanged: cC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L83-L97` → after: `L85-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L85-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L85-L168) · [Before (L83-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L83-L97)

```diff
-       return (0, wW.jsx)("div", {
-         className: NW()("SwitchContainer", {
-           SwitchContainerDisabled: mW
-         }),
-         onClick: () => {
-           mW || OW(!iW)
-         },
-         children: (0, wW.jsx)(LW.e, {
-           className: "SwitchCheckbox",
-           checked: iW,
-           onChange: WW => {
-             OW(WW.target.checked)
-           },
-           disabled: !!mW
-         })
+       const {
+         t: hC
+       } = (0, yC.E)(), {
+         userContext: kC
+       } = (0, KC.b)(), iC = (0, AC.c)(), [XC, RC] = (0, oC.useState)(null), [EC, xC] = (0, oC.useState)(null), [nC, wC] = (0, oC.useState)(!1), uC = (0, oC.useCallback)((() => {
+         xC(null), PC.e.getGameApprovalInfo(kC, DC).then((CC => {
+           iC.current && RC(CC)
+         })).catch((CC => {
+           console.error("Failed to get game approval info", CC), iC.current && xC(hC("studio:approvalLoadFailed"))
+         }))
+       }), [kC, DC, iC, hC]);
+       (0, oC.useEffect)((() => {
+         uC()
+       }), [uC]);
+       const jC = CC => {
+         nC || (wC(!0), PC.e.setGameApproval(kC, DC, CC).then((() => {
+ ... (68 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L101` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L172) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L101)

```diff
-   5706: (WW, iW, OW) => {
+   7697: (CC, DC, lC) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L103` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L174-L175) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L103)

```diff
-       b: () => wW
+       c: () => KC,
+       g: () => AC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L105-L110` → after: `L177-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L177-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L177-L186) · [Before (L105-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L105-L110)

```diff
-     var mW = OW(1089),
-       EW = OW.n(mW),
-       NW = OW(5318),
-       PW = OW(1172),
-       LW = OW(1283);
-     const cW = [...NW.n, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+     var oC = lC(382),
+       aC = lC(1312);
+     const PC = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
+     };
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L112` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L188) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L112)

```diff
-     function wW(WW) {
+     function AC() {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L114-L137` → after: `L190-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L190-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L190-L247) · [Before (L114-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L114-L137)

```diff
-         disabled: iW,
-         hideWrapper: OW
-       } = WW, {
-         t: mW
-       } = (0, PW.B)(), wW = WW.advancedMode ? cW.map((iW => [iW, WW.callbacks[iW]])) : NW.n.map((iW => [iW, WW.callbacks[iW]])), ZW = (0, LW.jsx)("div", {
-         className: EW()("PluginsGrid", {
-           SectionBody: !OW
-         }),
-         children: wW.map((WW => {
-           let [OW, mW] = WW;
-           return (0, LW.jsx)(tW, {
-             plugin: OW,
-             callbacks: mW,
-             disabled: iW
-           }, OW)
-         }))
- ... (8 more removed lines; see GitHub link above)
+         t: CC,
+         selectedLanguage: DC
+       } = (0, aC.E)();
+       return {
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
+ ... (42 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L142-L147` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L288-L289) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L142-L147)

```diff
-         plugin: iW,
-         callbacks: {
-           isEnabled: OW,
-           WK: mW
-         },
-         disabled: NW
+         schematicId: DC,
+         takedown: lC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L151` → after: `L293-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L293-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L293-L307) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L151)

```diff
-       } = (0, PW.B)(), wW = OW();
+       } = (0, kC.E)(), {
+         userContext: PC
+       } = (0, QC.b)(), [AC, KC] = (0, oC.useState)(function(CC) {
+         switch (CC) {
+           case "available":
+             return "closed";
+           case "asked":
+             return "sent";
+           case "unavailable":
+             return null
+         }
+       }(lC.review)), [LC, vC] = (0, oC.useState)(""), [bC, cC] = (0, oC.useState)(null), hC = null !== lC.policyId && null !== lC.at ? aC("creatorModeration:bannerTitle", {
+         date: new Date(lC.at).toLocaleDateString(),
+         policyName: (0, sC.g)(aC, lC.policyId)
+       }) : aC("creatorModeration:bannerTitleLegacy");
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L153-L161` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L309) · [Before (L153-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L153-L161)

```diff
-         className: EW()("PluginCard", {
-           PluginCardEnabled: wW,
-           PluginCardDisabledForm: NW
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": NW || void 0,
-         onClick: () => {
-           NW || mW(!wW)
-         },
+         className: "ManageWarningBanner StudioTakedownBanner",
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L163-L166` → after: `L311-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L311-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L311-L315) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L163-L166)

```diff
-           className: "PluginCardIcon",
-           children: (0, LW.jsx)("img", {
-             src: `/textures/games/classic/customGames/${iW}.png`,
-             alt: iW
+           className: "StudioTakedownBannerTitle",
+           children: hC
+         }), null !== lC.reason && (0, ZC.jsx)("div", {
+           children: aC("creatorModeration:moderatorNote", {
+             reason: lC.reason
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L168-L175` → after: `L317-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L317-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L317-L350) · [Before (L168-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L168-L175)

```diff
-         }), (0, LW.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, LW.jsx)("div", {
-             className: "PluginCardTitle",
-             children: cW(ZW[iW])
-           }), (0, LW.jsx)("div", {
-             className: "PluginCardDescription",
-             children: cW(xW[iW])
+         }), (0, ZC.jsx)("div", {
+           children: (0, sC.c)(aC, lC.policyId)
+         }), 1 === lC.recentStrikeCount && (0, ZC.jsx)("div", {
+           children: aC("creatorModeration:strikeOne")
+         }), lC.recentStrikeCount > 1 && (0, ZC.jsx)("div", {
+           children: aC("creatorModeration:strikeMany", {
+             count: lC.recentStrikeCount
+           })
+         }), "closed" === AC && (0, ZC.jsx)(RC.f, {
+           className: "StudioTakedownBannerAction",
+           onClick: () => {
+             KC("writing")
+           },
+           children: aC("creatorModeration:askForReview")
+         }), ("writing" === AC || "sending" === AC) && (0, ZC.jsxs)("div", {
+           className: "StudioTakedownBannerReview",
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L177-L179` → after: `L352-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L352-L356) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L177-L179)

```diff
-         }), (0, LW.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: cW(wW ? "general:on" : "general:off")
+         }), "sent" === AC && (0, ZC.jsx)("div", {
+           children: aC("creatorModeration:reviewSent")
+         }), null !== bC && (0, ZC.jsx)("div", {
+           className: "StudioTakedownBannerError",
+           children: bC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L184-L190` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L365-L368) · [Before (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L184-L190)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
+         "1h": 60,
+         "24h": 1440,
+         "7d": 10080,
+         "30d": 43200
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L193-L199` → after: `L371-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L371-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L371-L392) · [Before (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L193-L199)

```diff
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
+         minute: {
+           stepMinutes: 1,
+           untilMinutes: 20
+         },
+         fiveMinutes: {
+           stepMinutes: 5,
+           untilMinutes: 60
+         }
+       };
+ 
+     function tC(CC, DC) {
+       const lC = lC => CC.percentiles[DC.indexOf(lC)];
+       return {
+         count: CC.count,
+         playerCount: CC.playerCount,
+         sum: CC.sum,
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L201-L210` → after: `L394-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L394-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L394-L424) · [Before (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L201-L210)

```diff
-   },
-   5848: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => wW
-     });
-     var mW = OW(1089),
-       EW = OW.n(mW),
-       NW = OW(1172),
-       PW = OW(1391),
-       LW = OW(1283);
+     }
+     var FC = lC(5108),
+       JC = lC(6245),
+       OC = lC(1621),
+       VC = lC(6267),
+       HC = lC(6658),
+       WC = lC(7608),
+       mC = lC(7586),
+       fC = lC(7600),
+       GC = lC(7161),
+       gC = lC(7579),
+       zC = lC(7582),
+       YC = lC(7527),
+       NC = lC(4563),
+       pC = lC(7610),
+       CD = lC(7480),
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L213-L227` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L427-L430) · [Before (L213-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L213-L227)

```diff
-       let {
-         textKey: iW,
-         allowed: OW
-       } = WW;
-       const {
-         t: mW
-       } = (0, NW.B)();
-       return (0, LW.jsxs)("li", {
-         className: EW()("PolicyListItem", OW ? "Allowed" : "NotAllowed"),
-         children: [(0, LW.jsx)(PW.c, {
-           name: OW ? "check" : "x"
-         }), (0, LW.jsx)("span", {
-           children: mW(iW)
-         })]
-       })
+       if (null === CC) return "";
+       if ("number" === typeof CC) return Number.isFinite(CC) ? String(CC) : "";
+       const DC = aD.test(CC) ? `'${CC}` : CC;
+       return /[",\r\n]/.test(DC) ? `"${DC.replace(/"/g,'""')}"` : DC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L230-L244` → after: `L433-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L433-L435) · [Before (L230-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L230-L244)

```diff
-     function wW(WW) {
-       let {
-         allowed: iW,
-         notAllowed: OW
-       } = WW;
-       return (0, LW.jsxs)("ul", {
-         className: "PolicyList",
-         children: [iW.map((WW => (0, LW.jsx)(cW, {
-           textKey: WW,
-           allowed: !0
-         }, WW))), OW.map((WW => (0, LW.jsx)(cW, {
-           textKey: WW,
-           allowed: !1
-         }, WW)))]
-       })
+     function AD(CC, DC) {
+       const lC = new Date(CC).toISOString();
+       return "1d" === DC ? lC.slice(0, 10) : lC.replace(/\.\d{3}Z$/, "Z")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L246-L269` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L437-L440) · [Before (L246-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L246-L269)

```diff
-   },
-   5839: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => MW,
-       e: () => KW
-     });
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW),
-       PW = OW(80),
-       LW = OW(2953),
-       cW = OW(1172),
-       wW = OW(5693),
-       tW = OW(1391),
-       ZW = OW(1427),
-       xW = OW(1532),
- ... (8 more removed lines; see GitHub link above)
+     const KD = /[\\/:*?"<>|\u0000-\u001f]/g;
+ 
+     function LD(CC) {
+       return CC.replace(KD, "").replace(/ {2,}/g, " ").trim()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L271-L272` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L442) · [Before (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L271-L272)

```diff
-     const UW = LW.y.map((WW => `worldBuilder:publishingPolicy_${WW}`)),
-       kW = Object.keys(LW.z).map((WW => `worldBuilder:publishingPolicy_${WW}`));
+     var vD = lC(2004);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L276` → after: `L446-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L446-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L446-L451) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L276)

```diff
-         onScrolledToEnd: iW
+         icon: DC,
+         label: lC,
+         onClick: oC,
+         disabled: aC = !1,
+         active: PC = !1,
+         small: AC = !1
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L278-L293` → after: `L453-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L453-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L453-L467) · [Before (L278-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L278-L293)

```diff
-       const OW = (0, mW.useRef)(null),
-         {
-           after: EW
-         } = (0, lW.d)(OW, "y");
-       return (0, mW.useEffect)((() => {
-         EW || null === iW || void 0 === iW || iW()
-       }), [EW, iW]), (0, bW.jsx)("div", {
-         ref: OW,
-         className: NW()("PublishingPolicyRows", {
-           PublishingPolicyRowsMoreBelow: EW
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         children: (0, bW.jsx)(AW.c, {
-           allowed: UW,
-           notAllowed: kW
+       return (0, ZC.jsx)(OC.f, {
+         tooltipInner: lC,
+         placement: "top",
+         delayShow: 0,
+         children: (0, ZC.jsxs)(RC.P, {
+           className: AC ? "StudioSmallIconButton" : void 0,
+           active: PC,
+           disabled: aC,
+           onClick: oC,
+           children: [(0, ZC.jsx)(EC.b, {
+             name: DC
+           }), (0, ZC.jsx)("span", {
+             className: "VisuallyHidden",
+             children: lC
+           })]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L300` → after: `L475-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L475-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L475-L477) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L300)

```diff
-         onAnswer: iW
+         fileNameParts: DC,
+         getTable: lC,
+         disabled: oC = !1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L302-L304` → after: `L479-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L479-L481) · [Before (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L302-L304)

```diff
-       const [OW, EW] = (0, mW.useState)(!1), [NW, PW] = (0, mW.useState)(!1), LW = (0, mW.useCallback)((() => {
-         PW(!0)
-       }), []);
+       const {
+         t: aC
+       } = (0, kC.E)();
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L306-L342` → after: `L483-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L483-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L483-L495) · [Before (L306-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L306-L342)

```diff
-         close: () => {
-           iW(!1)
-         },
-         disableExitButton: !0,
-         body: (0, bW.jsxs)(ZW.i, {
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           padStartsOn: "content",
-           confirm: {
-             text: "worldBuilder:publishAsGame",
-             disabled: !OW,
-             onClick: () => {
-               iW(!0)
-             }
-           },
-           cancel: {
- ... (21 more removed lines; see GitHub link above)
+         small: !0,
+         icon: "download",
+         label: aC("Export Data"),
+         disabled: oC,
+         onClick: () => {
+           const CC = lC().map((CC => CC.map(PD).join(","))).join("\r\n");
+           (0, vD.downloadBlob)(new Blob([`${cD}${CC}`], {
+             type: "text/csv;charset=utf-8"
+           }), function(CC) {
+             const DC = CC.map(LD).filter((CC => "" !== CC)).join(" - ");
+             return `${""===DC?"export":DC}.csv`
+           }(DC))
+         }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L346-L368` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L504-L509) · [Before (L346-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L346-L368)

```diff
-     function KW() {
-       const {
-         t: WW
-       } = (0, cW.B)(), [iW, OW] = (0, mW.useState)(!1);
-       return (0, bW.jsxs)(bW.Fragment, {
-         children: [(0, bW.jsxs)(xW.Z, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             OW(!0)
-           },
-           children: [(0, bW.jsx)(tW.c, {
-             name: "shield-halved"
-           }), " ", WW("worldBuilder:publishingPolicy")]
-         }), iW && (0, bW.jsx)(jW, {
-           close: () => {
-             OW(!1)
- ... (7 more removed lines; see GitHub link above)
+     function QD(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return new Date(CC).toLocaleDateString(void 0, {
+         day: "numeric",
+         month: "short",
+         timeZone: DC ? "UTC" : void 0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L400-L429` → after: `L514-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L514-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L514-L520) · [Before (L400-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L400-L429)

```diff
-       let {
-         icon: iW,
-         title: OW,
-         disabled: mW,
-         children: EW
-       } = WW;
-       return (0, KW.jsxs)("div", {
-         className: lW()("ManageCard", {
-           ManageCardDisabled: mW
-         }),
-         children: [(0, KW.jsxs)("div", {
-           className: "ManageCardHead",
-           children: [(0, KW.jsx)("div", {
-             className: "ManageCardIcon",
-             children: (0, KW.jsx)(tW.c, {
-               name: iW
- ... (14 more removed lines; see GitHub link above)
+       return new Date(CC).toLocaleTimeString(void 0, kD)
+     }
+     var yD = lC(6259);
+     const iD = 864e5;
+ 
+     function XD(CC, DC) {
+       return "1d" === DC ? QD(CC, !0) : `${QD(CC)}, ${rD(CC)}`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L435-L436` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L527-L528) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L435-L436)

```diff
-         caption: OW,
-         children: mW
+         formatValue: oC,
+         noDataLabel: aC
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L438-L439` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L530-L533) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L438-L439)

```diff
-       return (0, KW.jsxs)("div", {
-         className: "ManageStackedField",
+       const {
+         t: PC
+       } = (0, kC.E)(), AC = CC => null === CC || void 0 === CC ? aC : oC(CC), KC = DC.comparisonBand;
+       return KC ? (0, ZC.jsxs)(ZC.Fragment, {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L441-L444` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L535) · [Before (L441-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L441-L444)

```diff
-           className: "ManageStackedFieldLabel",
-           children: iW
-         }), mW, OW && (0, KW.jsx)("div", {
-           className: "ManageStackedFieldCaption",
+           className: "StudioStatsChartTooltipSub SmallTextLight",
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L453-L455` → after: `L567-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L567-L572) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L453-L455)

```diff
-         caption: OW,
-         disabled: mW,
-         children: EW
+         interval: aC,
+         formatValue: PC,
+         noDataLabel: AC,
+         comparisonLabel: KC,
+         showValue: LC = !0,
+         lines: vC
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L458-L472` → after: `L577-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L577-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L577-L600) · [Before (L458-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L458-L472)

```diff
-         className: lW()("ManageField", {
-           ManageFieldDisabled: mW
-         }),
-         children: [(0, KW.jsxs)("div", {
-           className: "ManageFieldText",
-           children: [(0, KW.jsx)("div", {
-             className: "ManageFieldLabel",
-             children: iW
-           }), (0, KW.jsx)("div", {
-             className: "ManageFieldCaption",
-             children: OW
-           })]
-         }), (0, KW.jsx)("div", {
-           className: "ManageFieldControl",
-           children: EW
+         className: "StudioStatsChartTooltip",
+         children: [(0, ZC.jsx)("div", {
+           className: "StudioStatsChartTooltipTitle SmallTextLight",
+           children: XD(oC, aC)
+         }), LC && (0, ZC.jsx)("div", {
+           className: "StudioStatsChartTooltipValue",
+           children: null === bC.value ? AC : PC(bC.value)
+         }), null === vC || void 0 === vC ? void 0 : vC.map(((CC, DC) => {
+           var lC;
+           const oC = null === (lC = bC.lineValues) || void 0 === lC ? void 0 : lC[DC];
+           return (0, ZC.jsxs)("div", {
+             className: "StudioStatsChartTooltipLine SmallTextLight",
+             children: [(0, ZC.jsx)("span", {
+               className: "StudioStatsChartTooltipLineSwatch",
+               style: {
+                 backgroundColor: CC.colour
+ ... (8 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L480-L483` → after: `L645-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L645-L649) · [Before (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L480-L483)

```diff
-         schematicData: mW,
-         updateSchematicData: EW,
-         publishFormEnabled: NW,
-         formEnabled: PW
+         swatchClassName: DC,
+         colour: lC,
+         isFill: oC,
+         label: aC,
+         VJ: PC
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L487-L657` → after: `L653-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L653-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L653-L668) · [Before (L487-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L487-L657)

```diff
-       } = (0, LW.B)(), wW = !NW, tW = {
-         tpRequests: {
-           isEnabled: () => !mW.disableTpRequests,
-           WK: WW => EW("disableTpRequests", !WW)
-         },
-         spawnProtection: {
-           isEnabled: () => !mW.disableSpawnProtection,
-           WK: WW => EW("disableSpawnProtection", !WW)
-         },
-         spawnReset: {
-           isEnabled: () => !!mW.enableSpawnReset,
-           WK: WW => EW("enableSpawnReset", WW)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!mW.enableSmpMarketplace,
-           WK: WW => EW("enableSmpMarketplace", WW)
- ... (155 more removed lines; see GitHub link above)
+       } = (0, kC.E)();
+       return (0, ZC.jsxs)("span", {
+         className: "StudioStatsChartLegendEntry",
+         children: [(0, ZC.jsx)("span", {
+           className: AC()("StudioStatsChartLegendSwatch", DC),
+           style: oC ? {
+             backgroundColor: lC
+           } : {
+             color: lC
+           }
+         }), aC, void 0 !== PC && (0, ZC.jsx)("span", {
+           ...(0, RC.V)(),
+           className: "StudioStatsChartLegendRemove",
+           title: KC("general:remove"),
+           "aria-label": KC("general:remove"),
+           onClick: PC,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L659-L662` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L670) · [Before (L659-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L659-L662)

```diff
-             callbacks: tW,
-             disabled: wW,
-             advancedMode: !0,
-             hideWrapper: !0
+             name: "x"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L721-L724` → after: `L678-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L678-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L678-L682) · [Before (L721-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L721-L724)

```diff
-         schematicId: OW,
-         hasReadUploadPolicy: EW,
-         onPolicyValidationError: cW,
-         onThumbnailReady: wW
+         seriesLabel: DC,
+         seriesColour: lC,
+         comparisonLabel: oC,
+         comparisonIsBand: aC,
+         lines: PC
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L728-L752` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L686) · [Before (L728-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L728-L752)

```diff
-       } = (0, LW.B)(), [AW, bW] = (0, mW.useState)(null), [jW, UW] = (0, mW.useState)(""), [kW, sW] = (0, mW.useState)(""), [MW, SW] = (0, mW.useState)(!0), [YW, yW] = (0, mW.useState)(!1), TW = (0, mW.useRef)(!1), [JW, hW] = (0, mW.useState)(null), [HW, nW] = (0, mW.useState)(!1 … [truncated]
-         getRootProps: vW,
-         getInputProps: gW,
-         isDragActive: DW
-       } = (0, dW.e)({
-         accept: {
-           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
-         },
-         multiple: !1,
-         onDrop: async WW => {
-           if (0 === WW.length) return;
-           const iW = WW[0],
-             OW = ++eW.current;
-           hW(null), nW(!1), bW(null), UW(iW.name);
-           try {
-             const WW = await pW(iW);
- ... (9 more removed lines; see GitHub link above)
+       } = (0, kC.E)();
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L754-L759` → after: `L688-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L688-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L688-L704) · [Before (L754-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L754-L759)

```diff
-         className: "ThumbnailUploadContainer",
-         children: [(0, KW.jsxs)("div", {
-           ...vW({
-             className: lW()("ThumbnailUploadDropzone", {
-               ActiveDrag: DW,
-               ValidationError: RW
+         className: "StudioStatsChartLegend SmallTextLight",
+         children: [void 0 !== DC && void 0 !== lC && (0, ZC.jsx)(BD, {
+           colour: lC,
+           isFill: !0,
+           label: DC
+         }), null === PC || void 0 === PC ? void 0 : PC.map(((CC, DC) => (0, ZC.jsx)(BD, {
+           colour: CC.colour,
+           isFill: !0,
+           label: CC.label,
+           VJ: CC.VJ
+         }, `StudioChartLegendLine-${DC}`))), void 0 !== oC && aC && (0, ZC.jsxs)(ZC.Fragment, {
+           children: [(0, ZC.jsx)(BD, {
+             swatchClassName: "StudioStatsChartLegendSwatchComparisonBand",
+             colour: lD.comparison,
+             isFill: !1,
+             label: AC("studio:comparisonLegendBand", {
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L761-L810` → after: `L706-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L706-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L706-L710) · [Before (L761-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L761-L810)

```diff
-           }),
-           children: [(0, KW.jsx)("input", {
-             ...gW()
-           }), !DW && XW ? (0, KW.jsxs)(KW.Fragment, {
-             children: [(0, KW.jsxs)("div", {
-               className: "ThumbnailAspectPreviews",
-               children: [(0, KW.jsxs)("div", {
-                 className: "ThumbnailAspectPreview",
-                 children: [(0, KW.jsx)("div", {
-                   className: "ThumbnailAspectLabel",
-                   children: "1:1"
-                 }), (0, KW.jsx)("div", {
-                   className: "ThumbnailAspectFrame Square",
-                   children: (0, KW.jsx)("img", {
-                     src: XW,
-                     alt: "1:1 preview"
- ... (34 more removed lines; see GitHub link above)
+           }), (0, ZC.jsx)(BD, {
+             swatchClassName: "StudioStatsChartLegendSwatchComparison",
+             colour: lD.comparison,
+             isFill: !1,
+             label: AC("studio:comparisonLegendMedian")
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L812-L861` → after: `L712-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L712-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L712-L716) · [Before (L812-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L812-L861)

```diff
-         }), RW && (0, KW.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: xW("thumbnail:imageRequired")
-         }), (0, KW.jsx)(PW.b, {
-           className: lW()("ThumbnailUploadNameInput", {
-             ValidationError: GW
-           }),
-           placeholderText: xW("thumbnail:thumbnailName"),
-           defaultValue: kW,
-           onValueChange: WW => {
-             sW(WW)
-           },
-           maxLength: ZW.n
-         }), GW && (0, KW.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: xW("thumbnail:nameRequired", {
- ... (34 more removed lines; see GitHub link above)
+         }), void 0 !== oC && !aC && (0, ZC.jsx)(BD, {
+           swatchClassName: "StudioStatsChartLegendSwatchComparison",
+           colour: lD.comparison,
+           isFill: !1,
+           label: oC
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L869-L872` → after: `L723-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L723-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L723-L735) · [Before (L869-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L869-L872)

```diff
-         schematicId: iW,
-         ownedThumbnailCount: OW,
-         onClose: EW,
-         onThumbnailReady: NW
+         title: DC,
+         hoverInfo: lC,
+         anchorId: oC,
+         status: aC,
+         hasData: PC,
+         headerActions: KC,
+         filters: LC,
+         legend: vC,
+         csvExport: bC,
+         footerActions: cC,
+         className: hC,
+         cardRef: QC,
+         children: rC
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L876-L907` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L739) · [Before (L876-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L876-L907)

```diff
-       } = (0, LW.B)(), {
-         userContext: wW
-       } = (0, uW.e)(), [xW, AW] = (0, mW.useState)(!1), [bW, jW] = (0, mW.useState)(!1), [UW, kW] = (0, mW.useState)(!1), sW = (0, mW.useRef)(), {
-         loading: MW,
-         eligibility: SW
-       } = (0, vW.b)(), YW = (0, vW.e)();
-       (0, mW.useEffect)((() => () => {
-         clearTimeout(sW.current)
-       }), []);
-       const yW = [];
-       wW.isLoggedIn() || yW.push(PW("thumbnail:mustBeLoggedInToUpload")), OW >= ZW.bb && yW.push(PW("thumbnail:thumbnailLimitReachedPleaseDelete", {
-         max: ZW.bb
-       }));
-       const TW = null === SW || void 0 === SW ? void 0 : SW.thumbnailUploadWait;
-       if (TW && yW.push(YW("accountAge" === TW.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", TW.until)), !xW && yW.length > 0) return (0, KW.jsxs)("div", {
-         className: "ThumbnailUploaderInner",
- ... (16 more removed lines; see GitHub link above)
+       } = (0, kC.E)(), iC = void 0 !== bC || void 0 !== cC;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L909-L927` → after: `L741-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L741-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L741-L745) · [Before (L909-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L909-L927)

```diff
-         className: lW()("ThumbnailUploaderInner", {
-           ThumbnailUploaderSuccess: xW
-         }),
-         children: [xW && (0, KW.jsxs)("div", {
-           className: "ThumbnailUploadSuccessOverlay",
-           children: [(0, KW.jsxs)("div", {
-             className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
-             children: [(0, KW.jsx)(tW.c, {
-               name: "check"
-             }), (0, KW.jsx)(eW.d, {})]
-           }), (0, KW.jsx)("div", {
-             className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
-             children: PW("thumbnail:thumbnailUploaded")
-           })]
-         }), (0, KW.jsx)("h1", {
-           className: "SchematicPopupTitle",
- ... (3 more removed lines; see GitHub link above)
+         ref: QC,
+         id: oC,
+         className: AC()("StudioStatsChart", hC),
+         children: [(0, ZC.jsxs)("div", {
+           className: "StudioStatsChartHeader",
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L929-L943` → after: `L747-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L747-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L747-L750) · [Before (L929-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L929-L943)

```diff
-             className: "ThumbnailUploaderLeft",
-             children: [(0, KW.jsx)("h3", {
-               className: "SchematicPopupSubtitle",
-               children: PW("thumbnail:chooseImage", {
-                 maxSizeKb: DW
-               })
-             }), (0, KW.jsx)(XW, {
-               schematicId: iW,
-               hasReadUploadPolicy: bW,
-               onPolicyValidationError: () => {
-                 kW(!0)
-               },
-               onThumbnailReady: async (WW, iW, OW) => {
-                 await NW(WW, iW, OW), AW(!0), sW.current = setTimeout(EW, BW)
-               }
+             className: "StudioStatsChartTitle",
+             children: [DC, (0, ZC.jsx)(OC.d, {
+               hoverInfo: lC,
+               placement: "top"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L945-L966` → after: `L752-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L752-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L752-L776) · [Before (L945-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L945-L966)

```diff
-           }), (0, KW.jsxs)("div", {
-             className: "ThumbnailUploadPolicy",
-             children: [(0, KW.jsx)("h3", {
-               className: "ThumbnailUploadPolicyTitle",
-               children: PW("thumbnail:uploadPolicy")
-             }), (0, KW.jsx)(gW.c, {
-               allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
-               notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
-             }), (0, KW.jsxs)("label", {
-               className: lW()("ThumbnailUploadCheckbox Policy", {
-                 ValidationError: UW && !bW
-               }),
-               children: [(0, KW.jsx)("input", {
-                 type: "checkbox",
-                 checked: bW,
-                 onChange: WW => {
- ... (6 more removed lines; see GitHub link above)
+           }), void 0 !== KC && (0, ZC.jsx)("div", {
+             className: "StudioStatsChartHeaderActions",
+             children: KC
+           })]
+         }), void 0 !== LC && (0, ZC.jsx)("div", {
+           className: "StudioStatsChartFilters",
+           children: LC
+         }), "loading" === aC && (0, ZC.jsx)("div", {
+           className: "StudioStatsChartPlaceholder",
+           children: (0, ZC.jsx)(xC.e, {})
+         }), "error" === aC && (0, ZC.jsx)("div", {
+           className: "StudioStatsChartPlaceholder SmallTextLight",
+           children: yC("studio:statsUnavailable")
+         }), "ready" === aC && !PC && (0, ZC.jsx)("div", {
+           className: "StudioStatsChartPlaceholder SmallTextLight",
+           children: yC("studio:noDataForRange")
+ ... (9 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L975-L977` → after: `L785-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L785-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L785-L799) · [Before (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L975-L977)

```diff
-         imageUrl: iW,
-         thumbnailName: OW,
-         onClose: mW
+         title: DC,
+         hoverInfo: lC,
+         anchorId: oC,
+         status: aC,
+         points: PC,
+         interval: AC,
+         colour: KC,
+         formatValue: LC,
+         headerActions: vC,
+         markers: bC,
+         comparisonLabel: cC,
+         seriesLabel: hC,
+         allowDecimals: QC = !1,
+         lines: rC,
+         filters: yC
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L981-L1004` → after: `L803-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L803-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L803-L874) · [Before (L981-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L981-L1004)

```diff
-       } = (0, LW.B)();
-       return (0, KW.jsxs)("div", {
-         className: "ThumbnailDeleteConfirm",
-         children: [(0, KW.jsx)("div", {
-           className: "ThumbnailDeleteConfirmTitle",
-           children: EW("thumbnail:deleteThumbnail")
-         }), (0, KW.jsxs)("div", {
-           className: "ThumbnailDeleteConfirmImageContainer",
-           children: [null !== iW && (0, KW.jsx)("img", {
-             className: "ThumbnailDeleteConfirmImage",
-             src: iW,
-             alt: OW
-           }), (0, KW.jsx)("div", {
-             className: "ThumbnailGridItemLabel",
-             children: OW
-           })]
- ... (8 more removed lines; see GitHub link above)
+       } = (0, kC.E)(), XC = null !== rC && void 0 !== rC ? rC : [], RC = PC.filter((CC => null !== CC.value)).length, EC = XC.some((CC => CC.values.some((CC => null !== CC)))), xC = void 0 !== cC && PC.some((CC => null !== CC.comparisonValue && void 0 !== CC.comparisonValue)), nC … [truncated]
+         const lC = DC.values.map(((CC, DC) => {
+           var lC, oC;
+           return {
+             dateMs: null !== (lC = null === (oC = PC[DC]) || void 0 === oC ? void 0 : oC.dateMs) && void 0 !== lC ? lC : 0,
+             value: CC
+           }
+         }));
+         return Math.max(CC, (0, yD.J)(lC, LC, QC))
+       }), (0, yD.J)(PC, LC, QC));
+       let BC = PC;
+       XC.length > 0 && (BC = PC.map(((CC, DC) => ({
+         ...CC,
+         lineValues: XC.map((CC => {
+           var lC;
+           return null !== (lC = CC.values[DC]) && void 0 !== lC ? lC : null
+ ... (56 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1006-L1013` → after: `L876-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L876-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L876-L1002) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1006-L1013)

```diff
-               name: "trash-can"
-             }), " ", EW("general:delete")]
-           }), (0, KW.jsx)(NW.h, {
-             className: "ThumbnailDeleteConfirmButton",
-             onClick: () => mW(!1),
-             children: EW("general:cancel")
-           })]
-         })]
+               stroke: lD.grid,
+               strokeOpacity: .3,
+               strokeDasharray: "3 3",
+               vertical: !1
+             }), (0, ZC.jsx)(mC.c, {
+               dataKey: "dateMs",
+               type: "number",
+               domain: ["dataMin", "dataMax"],
+               scale: "time",
+               tickFormatter: CC => function(CC, DC, lC) {
+                 return "1d" === DC ? QD(CC, !0) : lC > 1.5 * iD ? QD(CC) : rD(CC)
+               }(CC, AC, jC),
+               stroke: lD.axis,
+               jc: {
+                 fontSize: 11
+               },
+ ... (111 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1016-L1017` → after: `L1005-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1005-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1005-L1016) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1016-L1017)

```diff
-     var GW = OW(192);
-     const IW = ["thumbnail:policyFollowGuidelines"],
+ 
+     function TD(CC) {
+       return Array.isArray(CC.labels) && Array.isArray(CC.values)
+     }
+     const dD = 11,
+       MD = 6,
+       ID = 2,
+       eD = 30,
+       qD = 6,
+       tD = 18,
+       FD = 140,
+       JD = 4,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1019-L1053` → after: `L1018-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1018-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1018-L1038) · [Before (L1019-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1019-L1053)

```diff
-         "custom-game-bad-thumbnail": {
-           policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
-           example: null,
-           fix: "thumbnail:rejectionBadThumbnailFix"
-         },
-         "thumbnail-random-irrelevant-content": {
-           policyRows: ["thumbnail:policyMustReflectGame"],
-           example: "thumbnail:rejectionIrrelevantExample",
-           fix: "thumbnail:rejectionIrrelevantFix"
-         },
-         "thumbnail-copyright-content": {
-           policyRows: ["thumbnail:policyCopyrightContent"],
-           example: "thumbnail:rejectionCopyrightExample",
-           fix: "thumbnail:rejectionCopyrightFix"
-         },
-         "thumbnail-unauthorized-bloxd-branding": {
- ... (19 more removed lines; see GitHub link above)
+         top: 8,
+         right: 8,
+         bottom: 0,
+         left: 0
+       };
+     let VD;
+ 
+     function HD(CC, DC) {
+       void 0 === VD && (VD = document.createElement("canvas").getContext("2d"));
+       const lC = getComputedStyle(DC),
+         oC = parseFloat(lC.letterSpacing) || 0,
+         aC = VD;
+       return CC.map((CC => null === aC ? CC.length * dD * .65 : (aC.font = `${lC.fontStyle} ${lC.fontWeight} ${dD}px ${lC.fontFamily}`, aC.measureText(CC).width + oC * CC.length)))
+     }
+ 
+     function WD(CC, DC, lC) {
+ ... (5 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1058-L1060` → after: `L1061-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1061-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1061-L1067) · [Before (L1058-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1058-L1060)

```diff
-         rejectedThumbnails: iW,
-         isAcknowledging: OW,
-         onAcknowledge: mW
+         x: oC = 0,
+         y: aC = 0,
+         index: PC = 0,
+         fill: AC,
+         layout: KC,
+         labels: LC,
+         openedIndex: vC
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1062-L1077` → after: `L1069-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1069-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1069-L1094) · [Before (L1062-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1062-L1077)

```diff
-       const {
-         t: EW
-       } = (0, LW.B)();
-       return (0, KW.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, KW.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: EW("thumbnail:rejectedByModerators")
-         }), iW.map((WW => (0, KW.jsx)(zW, {
-           rejected: WW
-         }, WW.thumbnail.id))), (0, KW.jsx)(NW.n, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: mW,
-           disabled: OW,
-           children: OW ? (0, KW.jsx)(cW.d, {}) : EW("thumbnail:gotIt")
-         })]
+       const bC = null !== (DC = KC.texts[PC]) && void 0 !== DC ? DC : "",
+         cC = null !== (lC = LC[PC]) && void 0 !== lC ? lC : "",
+         hC = PC === vC ? "bold" : void 0,
+         kC = bC !== cC ? (0, ZC.jsx)("title", {
+           children: cC
+         }) : null;
+       return KC.rotated ? (0, ZC.jsx)("g", {
+         transform: `translate(${oC},${aC})`,
+         children: (0, ZC.jsxs)("text", {
+           transform: "rotate(-90)",
+           textAnchor: "end",
+           dominantBaseline: "central",
+           fontSize: dD,
+           fontWeight: hC,
+           fill: AC,
+           children: [kC, bC]
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1082` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1099) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1082)

```diff
-       var iW;
+       var DC, lC;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1084-L1087` → after: `L1101-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1101-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1101-L1108) · [Before (L1084-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1084-L1087)

```diff
-         rejected: {
-           thumbnail: OW,
-           rejection: mW
-         }
+         points: aC,
+         colour: PC,
+         formatValue: AC,
+         allowDecimals: KC,
+         yAxisWidth: LC,
+         yAxisTicks: vC,
+         openedLabel: bC,
+         openedId: cC
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1089-L1114` → after: `L1110-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1110-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1110-L1169) · [Before (L1089-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1089-L1114)

```diff
-       const {
-         t: EW
-       } = (0, LW.B)(), NW = null !== (iW = (0, GW.c)(aW, mW.policyId)) && void 0 !== iW ? iW : aW["custom-game-bad-thumbnail"], PW = new Date(mW.at).toLocaleDateString();
-       return (0, KW.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, KW.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== OW.preview && (0, KW.jsx)("img", {
-             src: OW.preview,
-             alt: OW.name
-           }), null === OW.preview && (0, KW.jsx)(tW.c, {
-             name: "image-slash"
-           })]
-         }), (0, KW.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, KW.jsx)("div", {
- ... (10 more removed lines; see GitHub link above)
+       const hC = (0, oC.useRef)(null),
+         [kC, QC] = (0, oC.useState)(null),
+         rC = (0, oC.useCallback)((() => {
+           const CC = hC.current;
+           null !== CC && QC((DC => null !== DC && DC.width === CC.clientWidth && DC.height === CC.clientHeight ? DC : {
+             width: CC.clientWidth,
+             height: CC.clientHeight
+           }))
+         }), []);
+       (0, oC.useLayoutEffect)(rC), (0, oC.useLayoutEffect)((() => {
+         const CC = hC.current;
+         if (null === CC) return;
+         const DC = new ResizeObserver(rC);
+         return DC.observe(CC), () => {
+           DC.disconnect()
+         }
+ ... (44 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1116-L1126` → after: `L1171-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1171-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1171-L1195) · [Before (L1116-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1116-L1126)

```diff
-           }), NW.policyRows.length > 0 && (0, KW.jsx)("ul", {
-             className: "RejectedThumbnailPolicyRows",
-             children: NW.policyRows.map((WW => (0, KW.jsxs)("li", {
-               children: [(0, KW.jsx)(tW.c, {
-                 name: "x"
-               }), (0, KW.jsx)("span", {
-                 children: EW(WW)
-               })]
-             }, WW)))
-           }), (0, KW.jsxs)("div", {
-             children: [null !== NW.example && null === mW.reason && `${EW(NW.example)} `, EW(NW.fix)]
+           }), (0, ZC.jsx)(fC.e, {
+             stroke: lD.axis,
+             jc: {
+               fontSize: dD
+             },
+             tickFormatter: CC => AC(CC),
+             width: LC,
+             allowDecimals: KC,
+             allowDataOverflow: !0,
+             domain: void 0 === vC ? void 0 : [0, vC[vC.length - 1]],
+             ticks: vC
+           }), (0, ZC.jsx)(GC.c, {
+             content: (0, ZC.jsx)(GD, {
+               formatValue: AC
+             }),
+             shared: !1,
+ ... (9 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1128` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1197) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1128)

```diff
-         })]
+         })
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1134` → after: `L1202-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1202-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1202-L1218) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1134)

```diff
-       return null !== WW.preview ? WW.preview : WW.approved ? `${FW.clientSideServerUrls.s3Url}/${(0,hW.h)(WW.id)}` : null
+       let {
+         active: DC,
+         payload: lC,
+         formatValue: oC
+       } = CC;
+       if (!DC || !lC || 0 === lC.length) return null;
+       const aC = lC[0].payload;
+       return (0, ZC.jsxs)("div", {
+         className: "StudioStatsChartTooltip",
+         children: [(0, ZC.jsx)("div", {
+           className: "StudioStatsChartTooltipTitle SmallTextLight",
+           children: aC.label
+         }), (0, ZC.jsx)("div", {
+           className: "StudioStatsChartTooltipValue",
+           children: oC(aC.value)
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1138-L1142` → after: `L1222-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1222-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1222-L1227) · [Before (L1138-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1138-L1142)

```diff
-       return null !== WW.pendingKey ? {
-         pendingKey: WW.pendingKey
-       } : {
-         thumbnailId: WW.id
-       }
+       if (!(CC.target instanceof Element)) return;
+       const DC = CC.target.closest(".Dropdown-root");
+       if (!(DC instanceof HTMLElement)) return;
+       let lC = 0;
+       const oC = DC.closest(".StudioStatsChart");
+       null !== oC && (lC = oC.getBoundingClientRect().left + parseFloat(getComputedStyle(oC).paddingLeft)), DC.style.setProperty("--studio-filter-menu-max-width", DC.getBoundingClientRect().right - lC + "px")
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1148-L1151` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1232) · [Before (L1148-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1148-L1151)

```diff
-         schematicData: PW,
-         updateSchematicData: wW,
-         publishFormEnabled: ZW,
-         onClose: xW
+         children: DC
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1153-L1370` → after: `L1234-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1234-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1234-L1238) · [Before (L1153-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1153-L1370)

```diff
-       const {
-         t: AW
-       } = (0, LW.B)(), {
-         userContext: bW,
-         isUserContextUpdating: jW
-       } = (0, uW.e)(), UW = (0, nW.c)(), [kW, sW] = (0, mW.useState)([]), [MW, SW] = (0, mW.useState)([]), [YW, yW] = (0, mW.useState)(!0), [TW, JW] = (0, mW.useState)(!1), [hW, dW] = (0, mW.useState)(null !== (iW = PW.customThumbnailId) && void 0 !== iW ? iW : null), [eW, vW] =  … [truncated]
- 
-       function XW(WW, iW) {
-         fW.current && (clearTimeout(fW.current), fW.current = null), vW(WW), null !== WW && iW && (fW.current = setTimeout((() => {
-           vW(null), fW.current = null
-         }), 5e3))
-       }(0, mW.useEffect)((() => () => {
-         clearTimeout(pW.current), clearTimeout(fW.current)
-       }), []);
-       const BW = (0, mW.useCallback)((() => {
-         yW(!0), HW.e.getOwnedThumbnails(bW).then((WW => {
- ... (202 more removed lines; see GitHub link above)
+       return (0, ZC.jsx)("div", {
+         className: "StudioStatsBarChartFilters",
+         onMouseDownCapture: gD,
+         onTouchEndCapture: gD,
+         children: DC
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1380-L1383` → after: `L1244-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1244-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1244-L1256) · [Before (L1380-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1380-L1383)

```diff
-         schematicData: iW,
-         setTexturePack: OW,
-         initializeTexturePack: EW,
-         publishFormEnabled: NW
+         title: DC,
+         hoverInfo: lC,
+         anchorId: aC,
+         status: PC,
+         filters: AC,
+         data: KC,
+         colour: LC,
+         formatValue: vC,
+         allowDecimals: bC = !1,
+         pickedValues: cC,
+         onPickedValuesChange: hC,
+         openedLabel: QC = null,
+         openedId: rC = 0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1387-L1389` → after: `L1260-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1260-L1265) · [Before (L1387-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1387-L1389)

```diff
-       } = (0, LW.B)(), [cW, wW] = (0, mW.useState)(null), [tW, ZW] = (0, mW.useState)(null), [xW, AW] = (0, mW.useState)(!1), bW = (0, nW.c)(), jW = NW && !xW, UW = iW.customTexturePackKey;
- 
-       function kW(WW) {
+       } = (0, kC.E)(), [iC, XC] = (0, oC.useState)(""), RC = (0, oC.useMemo)((() => AC.map((CC => function(CC, DC) {
+         return CC.map((CC => "" === CC.label ? {
+           value: CC.value,
+           label: DC
+         } : CC))
+       }(CC, yC("general:default"))))), [AC, yC]), EC = RC.map(((CC, DC) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1391-L1394` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1267) · [Before (L1391-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1391-L1394)

```diff
-         wW(WW.metaData.id), ZW(null !== (iW = WW.metaData.fromFolderName) && void 0 !== iW ? iW : null), (WW.metaData.id !== Oi.n.CUSTOM || WW.metaData.fromFolderName) && OW(WW)
-       }
-       return (0, mW.useEffect)((() => {
-         UW && (AW(!0), (0, mi.b)(UW).then((WW => {
+         return function(CC, DC) {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1396-L1419` → after: `L1269-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1269-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1269-L1358) · [Before (L1396-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1396-L1419)

```diff
-           bW.current && (WW ? (wW(WW.metaData.id), ZW(null !== (iW = WW.metaData.fromFolderName) && void 0 !== iW ? iW : null), EW(WW)) : console.error(`No texture pack at ${UW}`))
-         })).catch((WW => {
-           console.error("Error fetching texture pack: ", WW)
-         })).finally((() => {
-           AW(!1)
-         })))
-       }), [UW, EW, bW]), (0, KW.jsxs)("div", {
-         className: "BloxdForm TexturePackSection",
-         children: [(0, KW.jsx)("div", {
-           className: "SectionTitle",
-           children: PW("customTexturePack:customTexturePack")
-         }), (0, KW.jsxs)("div", {
-           className: "TexturePackList",
-           children: [(0, KW.jsx)("div", {
-             className: lW()("TexturePack", {
-               Selected: null === cW && !xW,
- ... (8 more removed lines; see GitHub link above)
+           const oC = CC.find((CC => CC.value === DC));
+           return null !== (lC = null !== oC && void 0 !== oC ? oC : CC[0]) && void 0 !== lC ? lC : null
+         }(CC, null !== (lC = cC[DC]) && void 0 !== lC ? lC : null)
+       })), xC = [];
+       for (const oC of EC) null !== oC && xC.push(oC.value);
+       const nC = xC.length === EC.length ? function(CC, DC) {
+           let lC = CC;
+           for (const oC of DC) {
+             if (void 0 === lC) return;
+             if (TD(lC)) return void console.warn(`StudioStatsBarChart got ${DC.length} filters for data nested less deeply`);
+             lC = lC[oC]
+           }
+           if (void 0 !== lC) {
+             if (TD(lC)) return lC;
+             console.warn(`StudioStatsBarChart got ${DC.length} filters for data nested more deeply`)
+           }
+ ... (74 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1421-L1433` → after: `L1360-L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1360-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1360-L1411) · [Before (L1421-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1421-L1433)

```diff
-           }), Object.values(Oi.n).map((WW => (0, KW.jsx)(Ei.d, {
-             id: WW,
-             isSelected: WW === cW,
-             setSelected: kW,
-             disabled: !jW
-           }, WW)))]
-         }), cW === Oi.n.CUSTOM && (0, KW.jsx)(Ni.c, {
-           folderName: tW,
-           onTexturePackUpdated: kW,
-           disabled: !jW,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
+           }
+         }(jC, bC),
+         UC = void 0 === SC ? (0, yD.J)(jC.map((CC => ({
+           dateMs: 0,
+           value: CC.value
+         }))), vC, bC) : (0, yD.H)(SC, vC),
+         TC = (0, ZC.jsxs)(zD, {
+           children: [(0, ZC.jsx)(BC.c, {
+             className: "StudioStatsBarChartNameFilter",
+             placeholderText: yC("Filter by name"),
+             onValueChange: XC
+           }), RC.map(((CC, DC) => function(CC) {
+             return CC.length > 0
+           }(CC) ? (0, ZC.jsx)(NC.b, {
+             options: CC,
+             value: EC[DC],
+ ... (36 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1436` → after: `L1414-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1414-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1414-L1421) · [Before (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1436)

```diff
-     var Li = OW(5990);
+     const ND = 48,
+       pD = 22,
+       Cl = 14;
+ 
+     function Dl(CC, DC) {
+       const lC = CC.filter((CC => Math.round(CC.position) === DC)).map((CC => Number.isInteger(CC.position) ? CC.key : `${CC.key} (${CC.position})`));
+       return lC.length > 0 ? lC.join("; ") : null
+     }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1439-L1477` → after: `L1424-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1424-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1424-L1427) · [Before (L1439-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1439-L1477)

```diff
-       var iW;
-       let {
-         gameCategory: OW,
-         setGameCategory: mW,
-         disabled: EW
-       } = WW;
-       const PW = null !== (iW = (0, AW.jb)(OW)) && void 0 !== iW ? iW : "other";
-       return (0, KW.jsxs)("div", {
-         className: "GameCategoryPicker",
-         children: [(0, KW.jsx)(kW.e, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: EW,
-           children: (0, KW.jsx)(sW.e, {
-             options: AW.$.map((WW => ({
-               value: WW,
- ... (23 more removed lines; see GitHub link above)
+       const DC = new Map;
+       return null === CC || void 0 === CC || CC.points.forEach((CC => {
+         DC.set(CC.minute, CC)
+       })), DC
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1483-L1484` → after: `L1432-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1432-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1432-L1438) · [Before (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1483-L1484)

```diff
-         editor: iW,
-         onClose: OW
+         active: DC,
+         payload: lC,
+         maxBucketMinute: oC,
+         totalSessions: aC,
+         comparisonLabel: PC,
+         clickable: AC,
+         lines: KC
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1488-L1544` → after: `L1442-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1442-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1442-L1475) · [Before (L1488-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1488-L1544)

```diff
-       } = (0, LW.B)(), {
-         schematicData: EW,
-         updateSchematicData: NW,
-         publishFormEnabled: cW,
-         formEnabled: wW
-       } = iW;
-       return (0, KW.jsxs)(KW.Fragment, {
-         children: [(0, KW.jsxs)(SW, {
-           icon: "pen-to-square",
-           title: mW("worldBuilder:basicsSection"),
-           disabled: !wW,
-           children: [(0, KW.jsx)(YW, {
-             label: mW("general:name"),
-             caption: mW("worldBuilder:schematicNameTagsHint"),
-             children: (0, KW.jsx)(PW.b, {
-               className: "SchematicPageName",
- ... (41 more removed lines; see GitHub link above)
+       } = (0, kC.E)();
+       if (!DC || !lC || 0 === lC.length) return null;
+       const bC = lC[0].payload;
+       return (0, ZC.jsxs)("div", {
+         className: "StudioStatsChartTooltip",
+         children: [(0, ZC.jsx)("div", {
+           className: "StudioStatsChartTooltipTitle SmallTextLight",
+           children: vC("studio:dropoffTooltipMinute", {
+             minutes: (0, yD.x)(bC.minute, oC)
+           })
+         }), null !== bC.percent && (0, ZC.jsx)("div", {
+           className: "StudioStatsChartTooltipValue",
+           children: (0, yD.n)(bC.percent)
+         }), KC.map(((CC, DC) => {
+           const lC = bC.lineValues[DC];
+           return (0, ZC.jsxs)("div", {
+ ... (18 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1552` → after: `L1487-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1487-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1487-L1500) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1552)

```diff
-         editor: iW
+         title: aC,
+         hoverInfo: PC,
+         anchorId: AC,
+         status: KC,
+         curve: LC,
+         headerActions: vC,
+         comparisonCurve: bC,
+         comparisonLabel: cC,
+         seriesLabel: hC,
+         onMinuteClick: QC,
+         verticalLabelFilters: rC = [],
+         verticalLabels: yC = [],
+         lines: iC = [],
+         filters: XC
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1556-L1586` → after: `L1504-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1504-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1504-L1736) · [Before (L1556-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1556-L1586)

```diff
-       } = (0, LW.B)(), {
-         schematicData: mW,
-         formEnabled: EW,
-         hasUnsavedChanges: PW,
-         publishSuspendedUntil: ZW
-       } = iW, xW = (0, vW.i)(), lW = !0 === mW.gamePublished ? ZW : null, AW = EW && PW && null === lW;
-       return (0, KW.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== lW && (0, KW.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: xW(lW)
-         }), EW && PW && null === lW && (0, KW.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, KW.jsx)("span", {
-             className: "SchematicPageFooterStatusDot"
-           }), OW("worldBuilder:unsavedChanges")]
- ... (15 more removed lines; see GitHub link above)
+       } = (0, kC.E)(), [EC, xC] = (0, oC.useState)([]), nC = (0, oC.useRef)(null), wC = (0, oC.useMemo)((() => rC.map((CC => function(CC, DC) {
+         return CC.map((CC => "" === CC.label ? {
+           value: CC.value,
+           label: DC
+         } : CC))
+       }(CC, RC("general:default"))))), [rC, RC]), uC = wC.map(((CC, DC) => {
+         var lC;
+         return function(CC, DC) {
+           var lC;
+           const oC = CC.find((CC => CC.value === DC));
+           return null !== (lC = null !== oC && void 0 !== oC ? oC : CC[0]) && void 0 !== lC ? lC : null
+         }(CC, null !== (lC = EC[DC]) && void 0 !== lC ? lC : null)
+       })), jC = [];
+       for (const oC of uC) null !== oC && jC.push(oC.value);
+       const SC = jC.length === uC.length ? function(CC, DC) {
+         let lC = CC;
+ ... (217 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1588` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1738) · [Before (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1588)

```diff
-         })]
+         })
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1593-L1601` → after: `L1747-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1747-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1747-L1758) · [Before (L1593-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1593-L1601)

```diff
-       let {
-         schematic: iW,
-         onSchematicUpdate: OW,
-         onClose: EW,
-         inSourceWorld: PW
-       } = WW;
-       const {
-         t: cW
-       } = (0, LW.B)();
+       return {
+         p20: null,
+         p50: CC,
+         p80: null
+       }
+     }
+     const Kl = {
+         p20: null,
+         p50: null,
+         p80: null
+       },
+       Ll = 864e5;
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1603-L1604` → after: `L1760-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1760-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1760-L1776) · [Before (L1603-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1603-L1604)

```diff
-       function wW() {
-         null === EW || void 0 === EW || EW()
+     function vl(CC) {
+       const DC = (0, yD.L)(CC.rankingWindow),
+         lC = CC.sessionDurationHistogram ? (0, yD.Q)(CC.sessionDurationHistogram.sessionCounts, CC.sessionDurationHistogram.maxBucketMinute) : null;
+       return {
+         endDay: CC.endDay,
+         kind: "game",
+         points: (0, yD.R)(CC).map(bl),
+         ranking: {
+           avgDailyPlays: Al(DC.avgDailyPlays),
+           avgSessionMs: Al(DC.avgSessionMs),
+           sessionsPerPlayer: Al(DC.sessionsPerPlayer)
+         },
+         dropoffCurve: null === lC ? null : {
+           maxBucketMinute: lC.maxBucketMinute,
+           survivalPercents: lC.points.map((CC => Al(CC.percent)))
+         },
+ ... (1 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1637-L1653` → after: `L1781-L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1781-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1781-L1787) · [Before (L1637-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1637-L1653)

```diff
-       let {
-         schematic: iW,
-         onSchematicUpdate: OW,
-         onClose: mW,
-         inSourceWorld: NW
-       } = WW;
-       EW.NotificationProvider.showCustomPopup({
-         body: WW => (0, KW.jsx)(xi, {
-           schematic: iW,
-           onSchematicUpdate: OW,
-           onClose: WW,
-           inSourceWorld: NW
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: mW,
-         unlockPointerKey: "schematicPagePopup"
- ... (1 more removed lines; see GitHub link above)
+       return {
+         dateMs: CC.dateMs,
+         plays: Al(CC.plays),
+         uniquePlayers: Al(CC.uniquePlayers),
+         avgSessionMs: Al(CC.avgSessionMs),
+         sessionsPerPlayer: Al(CC.sessionsPerPlayer)
+       }
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1672-L1675` → after: `L1791-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1791-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L1791-L2099) · [Before (L1672-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1672-L1675)

```diff
-       let {
-         editor: iW,
-         className: OW,
-         publishRefusal: mW = null
+       const DC = CC.plays.data.length,
+         lC = Date.parse(`${CC.endDay}T00:00:00Z`),
+         oC = CC.plays.data.map(((oC, aC) => ({
+           dateMs: lC - (DC - 1 - aC) * Ll,
+           plays: oC,
+           uniquePlayers: CC.uniquePlayers.data[aC],
+           avgSessionMs: CC.sessionMs.data[aC],
+           sessionsPerPlayer: CC.rankingWindow.sessionsPerPlayer
+         }))),
+         aC = CC.dropoffCurve;
+       return {
+         endDay: CC.endDay,
+         kind: "percentiles",
+         points: oC,
+         ranking: {
+           avgDailyPlays: CC.rankingWindow.dailyPlays,
+ ... (293 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1679-L1696` → after: `L2103-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2103-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L2103-L2147) · [Before (L1679-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1679-L1696)

```diff
-       } = (0, NW.B)(), {
-         schematicData: AW,
-         formEnabled: bW,
-         publishFormEnabled: jW,
-         publishSuspendedUntil: UW
-       } = iW, kW = !bW || !jW, sW = (0, ZW.i)();
-       return (0, xW.jsxs)("div", {
-         className: EW()("PublishButtonContainer", OW),
-         children: [iW.canEditSourceWorld && (0, xW.jsxs)(LW.f, {
-           onClick: iW.editSourceWorld,
-           disabled: kW,
-           children: [(0, xW.jsx)(PW.c, {
-             name: "edit"
-           }), " ", lW("worldBuilder:editSourceWorld")]
-         }), !AW.gamePublished && (0, xW.jsx)(cW.f, {
-           tooltipInner: (0, xW.jsx)("div", {
- ... (2 more removed lines; see GitHub link above)
+       } = (0, kC.E)();
+       return null === DC.value ? (0, ZC.jsx)("div", {
+         className: "StudioMetricCardChange"
+       }) : "unchanged" === DC.value.direction ? (0, ZC.jsx)("div", {
+         className: "StudioMetricCardChange",
+         children: lC("studio:metricNoChangeVsPrevious", {
+           days: DC.comparisonDays
+         })
+       }) : (0, ZC.jsxs)("div", {
+         className: AC()("StudioMetricCardChange", {
+           StudioMetricCardChangeUp: "up" === DC.value.direction,
+           StudioMetricCardChangeDown: "down" === DC.value.direction
+         }),
+         children: [(0, ZC.jsx)(EC.b, {
+           name: "up" === DC.value.direction ? "caret-up" : "caret-down"
+         }), lC("studio:metricChangeVsPrevious", {
+ ... (29 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1698-L1704` → after: `L2149-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2149-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L2149-L2215) · [Before (L1698-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1698-L1704)

```diff
-           children: (0, xW.jsxs)(LW.n, {
-             onClick: () => iW.saveSchematic(!0),
-             disabled: kW || null !== mW || null !== UW,
-             children: [(0, xW.jsx)(PW.c, {
-               name: "rocket-launch"
-             }), " ", lW("worldBuilder:publishAsGame"), " ", (0, xW.jsx)(PW.c, {
-               name: "info-circle"
+           children: lC(Ol[oC])
+         })
+       }
+       const aC = DC.change;
+       if (null === aC || "unchanged" === aC.direction) return (0, ZC.jsx)("div", {
+         className: "StudioMetricCardComparison",
+         children: lC("studio:metricVsComparison", {
+           label: DC.label,
+           value: DC.formattedValue
+         })
+       });
+       const PC = "up" === aC.direction;
+       return (0, ZC.jsxs)("div", {
+         className: AC()("StudioMetricCardComparison", {
+           StudioMetricCardComparisonAhead: PC,
+           StudioMetricCardComparisonBehind: !PC
+ ... (51 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1707-L1711` → after: `L2338-L2431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2338-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L2338-L2431) · [Before (L1707-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1707-L1711)

```diff
-         }), !0 === AW.gamePublished && (0, xW.jsxs)(xW.Fragment, {
-           children: [(0, xW.jsx)(cW.f, {
-             tooltipInner: (0, xW.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: lW("worldBuilder:unpublishAsGameDescription")
+         }),
+         kD = CC => {
+           var DC, lC;
+           return {
+             value: (0, yD.E)(null !== (DC = null === pC || void 0 === pC ? void 0 : pC[CC]) && void 0 !== DC ? DC : null, null !== (lC = null === CD || void 0 === CD ? void 0 : CD[CC]) && void 0 !== lC ? lC : null),
+             comparisonDays: AD
+           }
+         },
+         QD = "customGamePercentiles" === xC.type ? wC("studio:comparisonCustomGamePercentiles") : xC.name,
+         rD = null === mC ? void 0 : QD;
+       let iD = rD;
+       void 0 !== rD && "percentiles" === (null === mC || void 0 === mC ? void 0 : mC.kind) && (iD = wC("studio:comparisonCurrentWindow", {
+         label: QD,
+         days: vD
+       }));
+       const XD = (CC, DC, lC) => {
+ ... (78 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1713-L1719` → after: `L2433-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2433-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L2433-L2465) · [Before (L1713-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1713-L1719)

```diff
-             children: (0, xW.jsxs)(LW.O, {
-               onClick: iW.unpublishSchematic,
-               disabled: kW,
-               children: [(0, xW.jsx)(PW.c, {
-                 name: "rocket-launch"
-               }), " ", lW("worldBuilder:unpublishAsGame"), " ", (0, xW.jsx)(PW.c, {
-                 name: "info-circle"
+             id: wl.rankingMetrics,
+             children: (0, ZC.jsxs)("div", {
+               className: "StudioMetricsGrid",
+               children: [(0, ZC.jsx)(Hl, {
+                 icon: "joystick",
+                 label: wC("studio:metricAvgDailyPlays"),
+                 value: pC && null !== pC.avgDailyPlays ? (0, LC.I)(Math.round(pC.avgDailyPlays)) : "-",
+                 hoverInfo: wC("studio:metricAvgDailyPlaysInfo", {
+                   range: KD
+                 }),
+                 change: kD("avgDailyPlays"),
+                 comparison: RD("avgDailyPlays", (CC => (0, LC.I)(Math.round(CC)))),
+                 isPlaceholder: !pC || null === pC.avgDailyPlays
+               }), (0, ZC.jsx)(Hl, {
+                 icon: "hourglass-clock",
+                 label: wC("studio:metricAvgSession"),
+ ... (17 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1722-L1727` → after: `L2468-L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2468-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L2468-L2602) · [Before (L1722-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1722-L1727)

```diff
-           }), (0, xW.jsxs)(LW.f, {
-             onClick: iW.playGame,
-             disabled: kW,
-             children: [(0, xW.jsx)(PW.c, {
-               name: "joystick"
-             }), " ", lW("general:playGame")]
+           }), (0, ZC.jsxs)(Fl, {
+             title: wC("studio:sectionHistoricalMetrics"),
+             id: wl.historicalMetrics,
+             children: [(0, ZC.jsx)("div", {
+               className: "StudioMetricsRangeTabs",
+               children: Ml.map((CC => (0, ZC.jsx)(RC.P, {
+                 active: dC === CC,
+                 onClick: () => {
+                   MC(CC)
+                 },
+                 children: wC("studio:lastNDays", {
+                   days: CC
+                 })
+               }, CC)))
+             }), "error" === BC.status && (0, ZC.jsxs)("div", {
+               className: "StudioMetricsChartsError",
+ ... (119 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1729-L1736` → after: `L2604-L30930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2604-L30930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L2604-L30930) · [Before (L1729-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1729-L1736)

```diff
-         }), !bW && (0, xW.jsx)(wW.d, {
-           loaderType: "Secondary"
-         }), !AW.gamePublished && null !== UW && (0, xW.jsx)("div", {
-           className: "PublishSuspendedNotice",
-           children: sW(UW)
-         }), iW.askingPublishingPolicy && (0, xW.jsx)(tW.b, {
-           onAnswer: iW.answerPublishingPolicy
-         })]
+         })
+       })
+     }
+     const ml = "_bloxd",
+       fl = {
+         eventsPerPlayerPerMinute: 20,
+         positionsPerPlayerPerMinute: 120,
+         maxEventTypeLength: 64,
+         maxEventValueLength: 128,
+         maxGameCategoryIdLength: 128,
+         maxGameCategories: 20,
+         maxEventTypesPerCategory: 20,
+         maxEventValuesPerType: 50,
+         maxGameDistinctPositions: 1e5,
+         maxRoomDistinctPositions: 2e4
+       };
+ ... (28311 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1739-L1748` → after: `L30939-L31056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30939-L31056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L30939-L31056) · [Before (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1739-L1748)

```diff
-   },
-   5897: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => EW
-     });
-     var mW = OW(1185);
-     async function EW(WW) {
-       const iW = await fetch(`${mW.clientSideServerUrls.s3Url}/${WW}`, {
-         headers: {
-           Accept: "application/json"
+   }), [AC, DC, PC, lC]);
+   const uC = "loaded" === vC.status ? vC.game : null;
+   return (0, ZC.jsxs)("div", {
+     className: "StudioGamePage",
+     children: ["loading" === vC.status && (0, ZC.jsx)("div", {
+       className: "StudioGamePageCentredMessage",
+       children: (0, ZC.jsx)(xC.e, {})
+     }), "error" === vC.status && (0, ZC.jsxs)("div", {
+       className: "StudioGamePageCentredMessage StudioGamePageError",
+       children: [(0, ZC.jsx)(EC.b, {
+         name: "face-dizzy"
+       }), (0, ZC.jsx)("div", {
+         children: CC("studio:failedToLoadGame")
+       })]
+     }), "notAuthorised" === vC.status && (0, ZC.jsxs)("div", {
+       className: "StudioGamePageCentredMessage StudioGamePageError",
+ ... (102 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1755-L1765` → after: `L31059-L31087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31059-L31087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31059-L31087) · [Before (L1755-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1755-L1765)

```diff
-   },
-   5856: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => LW,
-       e: () => cW,
-       i: () => wW
-     });
-     var mW = OW(62),
-       EW = OW(1584),
-       NW = OW(1172),
-       PW = OW(1107);
+     return {
+       minX: CC.min[0],
+       maxX: CC.max[0],
+       minZ: CC.min[2],
+       maxZ: CC.max[2],
+       values: DC
+     }
+   }
+   lC.d(DC, {
+     B: () => ZC,
+     F: () => wC,
+     G: () => hC,
+     H: () => nC,
+     L: () => LC,
+     M: () => kC,
+     Q: () => uC,
+ ... (13 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1767-L1789` → after: `L31089-L31125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31089-L31125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31089-L31125) · [Before (L1767-L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1767-L1789)

```diff
-     function LW() {
-       let WW = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: iW
-       } = (0, PW.e)(), [OW, NW] = (0, mW.useState)((() => ({
-         loading: WW && iW.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, mW.useEffect)((() => {
-           if (!WW || !iW.isLoggedIn()) return void NW({
-             loading: !1,
-             eligibility: null
-           });
-           let OW = !1;
-           return EW.e.getCreatorEligibility(iW).then((WW => {
-             OW || NW({
- ... (7 more removed lines; see GitHub link above)
+   function PC(CC, DC, lC) {
+     let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aC;
+     const PC = DC.length;
+     if (0 === PC) return null;
+     const AC = new Array(lC).fill(1 / 0),
+       KC = new Array(lC).fill(-1 / 0),
+       LC = Array.from({
+         length: lC
+       }, (() => new Map)),
+       vC = Array.from({
+         length: lC
+       }, (() => new Map));
+     let bC = 0;
+     for (let aC = 0; aC < PC; aC++) {
+       bC += DC[aC];
+       for (let oC = 0; oC < lC; oC++) {
+ ... (21 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1794-L1804` → after: `L31128-L31140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31128-L31140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31128-L31140) · [Before (L1794-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1794-L1804)

```diff
-         }), [iW, WW]), null === OW.eligibility) return OW;
-       const LW = Date.now(),
-         {
-           thumbnailUploadWait: cW,
-           publishSuspendedUntil: wW
-         } = OW.eligibility;
-       return {
-         loading: OW.loading,
-         eligibility: {
-           thumbnailUploadWait: null !== cW && cW.until > LW ? cW : null,
-           publishSuspendedUntil: null !== wW && wW > LW ? wW : null
+       if (null === aC || kC - aC.count < bC * oC) break;
+       const {
+         axis: PC,
+         isLow: cC
+       } = aC, yC = cC ? AC[PC] : KC[PC];
+       for (const oC of null !== (rC = vC[PC].get(yC)) && void 0 !== rC ? rC : []) {
+         var rC;
+         if (!hC[oC]) {
+           hC[oC] = 1, kC -= DC[oC];
+           for (let aC = 0; aC < lC; aC++) {
+             const PC = CC[oC * lC + aC];
+             LC[aC].set(PC, LC[aC].get(PC) - DC[oC])
+           }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1809-L1819` → after: `L31151-L31166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31151-L31166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31151-L31166) · [Before (L1809-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1809-L1819)

```diff
-     function cW() {
-       const {
-         t: WW,
-         selectedLanguage: iW
-       } = (0, NW.B)();
-       return (OW, mW) => WW(OW, {
-         date: (0, NW.e)(iW.code, OW, mW, {
-           dateStyle: "medium",
-           timeStyle: "short"
-         })
-       })
+   function AC(CC) {
+     const DC = [],
+       lC = [];
+     for (const [aC, PC] of Object.entries(CC.values))
+       for (const [CC, oC] of Object.entries(PC)) oC > 0 && (DC.push(Number(aC), Number(CC)), lC.push(oC));
+     const oC = PC(DC, lC, 2);
+     return null === oC ? {
+       minX: CC.minX,
+       maxX: CC.maxX,
+       minZ: CC.minZ,
+       maxZ: CC.maxZ
+     } : {
+       minX: oC.min[0],
+       maxX: oC.max[0],
+       minZ: oC.min[1],
+       maxZ: oC.max[1]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1822-L1836` → after: `L31170-L31182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31170-L31182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31170-L31182) · [Before (L1822-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1822-L1836)

```diff
-     function wW() {
-       const {
-         t: WW,
-         selectedLanguage: iW
-       } = (0, NW.B)();
-       return OW => {
-         const mW = "worldBuilder:publishSuspended";
-         return WW(mW, {
-           date: (0, NW.e)(iW.code, mW, OW, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
-         })
-       }
+   function KC(CC) {
+     const DC = [],
+       lC = [];
+     for (const [aC, PC] of Object.entries(CC.frequencies))
+       for (const [CC, oC] of Object.entries(PC))
+         for (const [PC, AC] of Object.entries(oC)) AC > 0 && (DC.push(Number(aC), Number(CC), Number(PC)), lC.push(AC));
+     const oC = PC(DC, lC, 3);
+     return null === oC ? {
+       min: CC.min,
+       max: CC.max
+     } : {
+       min: oC.min,
+       max: oC.max
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1838-L1857` → after: `L31184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31184) · [Before (L1838-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1838-L1857)

```diff
-   },
-   5990: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => sW
-     });
-     var mW = OW(62),
-       EW = OW(1365),
-       NW = OW(1052),
-       PW = OW(154),
-       LW = OW(2953),
-       cW = OW(1642),
-       wW = OW(25),
-       tW = OW(2037),
-       ZW = OW(1584),
-       xW = OW(5282),
-       lW = OW(1422),
- ... (4 more removed lines; see GitHub link above)
+   }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1859` → after: `L31186-L31468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31186-L31468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31186-L31468) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1859)

```diff
-     function kW(WW, iW) {
+   function LC(CC) {
+     const DC = Math.pow(10, Math.floor(Math.log10(Math.max(1, CC)))),
+       lC = [1, 2, 5, 10].find((lC => lC * DC >= CC));
+     return Math.max(1, lC * DC)
+   }
+   const vC = .05;
+ 
+   function bC(CC, DC) {
+     const lC = CC.length - DC,
+       oC = DC + Math.floor(lC / 2);
+     return lC % 2 === 1 ? CC[oC] : (CC[oC - 1] + CC[oC]) / 2
+   }
+ 
+   function cC(CC, DC) {
+     let lC = 0,
+       oC = CC.length;
+ ... (267 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1861-L1882` → after: `L31470-L31476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31470-L31476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31470-L31476) · [Before (L1861-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1861-L1882)

```diff
-         schematicId: WW.schematicId,
-         name: WW.name,
-         description: WW.description,
-         gamePublished: iW,
-         gameCategory: WW.gameCategory,
-         defaultGamemode: WW.defaultGamemode,
-         voidDeathHeight: WW.voidDeathHeight,
-         disableKeepInventory: WW.disableKeepInventory,
-         disableTpRequests: WW.disableTpRequests,
-         disableLobbySpawn: WW.disableLobbySpawn,
-         disableMobs: WW.disableMobs,
-         disableSpawnProtection: WW.disableSpawnProtection,
-         disableFallDamage: WW.disableFallDamage,
-         worldBorder: WW.worldBorder,
-         hideLobbyCode: WW.hideLobbyCode,
-         enableSmpMarketplace: WW.enableSmpMarketplace,
- ... (6 more removed lines; see GitHub link above)
+         replay: oC,
+         domEvents: await CC.loadDomEvents(oC.rrwebUrl)
+       }
+     } catch (PC) {
+       return console.warn("Failed to load a Studio replay's page events; playing the video without them", PC), {
+         replay: oC,
+         domEvents: []
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1886-L1897` → after: `L31481-L31508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31481-L31508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31481-L31508) · [Before (L1886-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1886-L1897)

```diff
-     function sW(WW) {
-       var iW, OW;
-       let {
-         onNavigateAway: sW,
-         inSourceWorld: MW = !1,
-         canManage: KW = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: SW
-       } = (0, bW.e)(), YW = (0, jW.useNavigatePreserveSearch)(), [yW, TW] = (0, mW.useState)({
-         ...WW
-       }), [JW, hW] = (0, mW.useState)("Enter"), [HW, nW] = (0, mW.useState)(void 0), [uW, oW] = (0, mW.useState)(!1), dW = (0, mW.useRef)(kW(WW, WW.gamePublished)), eW = (0, mW.useRef)(void 0), vW = "Enter" === JW, gW = null !== (iW = null === (OW = (0, UW.b)(KW).eligibility) ||  … [truncated]
+   function MC(CC) {
+     return {
+       videoSegments: CC.videoSegments.map((CC => {
+         const {
+           sequence: DC,
+           startMs: lC,
+           endMs: oC,
+           width: aC,
+           height: PC
+         } = CC;
+         return {
+           ..."url" in CC ? {
+             url: CC.url
+           } : {
+             parts: CC.parts,
+             partUrls: CC.partUrls
+ ... (12 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1899-L1903` → after: `L31510-L31566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31510-L31566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31510-L31566) · [Before (L1899-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1899-L1903)

```diff
-       function pW(WW, iW) {
-         TW((OW => ({
-           ...OW,
-           [WW]: iW
-         })))
+   function IC(CC, DC, lC) {
+     return {
+       ...MC(CC),
+       windows: CC.windows,
+       domEvents: DC,
+       recordedPointer: LC(CC),
+       chapters: CC.windows.map(((CC, DC) => ({
+         label: lC(DC + 1),
+         startMs: CC.startMs,
+         endMs: CC.endMs
+       }))),
+       markers: []
+     }
+   }
+ }, 6259: (CC, DC, lC) => {
+   lC.d(DC, {
+ ... (41 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1905-L1907` → after: `L31568-L31600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31568-L31600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31568-L31600) · [Before (L1905-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1905-L1907)

```diff
-       const fW = (0, mW.useCallback)((WW => {
-         eW.current = WW, nW(WW)
-       }), []);
+     }))
+   }
+ 
+   function KC(CC, DC) {
+     return CC.slice(Math.max(0, CC.length - DC))
+   }
+ 
+   function LC(CC, DC) {
+     return CC.map((CC => ({
+       dateMs: CC.dateMs,
+       value: CC[DC]
+     })))
+   }
+ 
+   function vC(CC, DC) {
+     const lC = DC.bucketMinutes * oC,
+ ... (17 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1909-L1910` → after: `L31602-L31641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31602-L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31602-L31641) · [Before (L1909-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1909-L1910)

```diff
-       function CW() {
-         return (0, cW.w)((0, NW.r)(yW.schematicId), yW)
+   function rC(CC, DC) {
+     let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+     const oC = CC.reduce(((CC, DC) => {
+       var lC, oC, aC, PC;
+       const AC = Math.max(null !== (lC = DC.value) && void 0 !== lC ? lC : 0, null !== (oC = DC.comparisonValue) && void 0 !== oC ? oC : 0, null !== (aC = null === (PC = DC.comparisonBand) || void 0 === PC ? void 0 : PC[1]) && void 0 !== aC ? aC : 0);
+       return Math.max(CC, AC)
+     }), 0);
+     let aC = 0;
+     for (let PC = 0; PC <= QC; PC++) {
+       const CC = 1.1 * oC * PC / QC,
+         AC = lC ? CC : Math.round(CC);
+       aC = Math.max(aC, DC(AC).length)
+     }
+     return iC(aC)
+   }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1913-L1938` → after: `L31653-L31785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31653-L31785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31653-L31785) · [Before (L1913-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1913-L1938)

```diff
-       function XW(WW, iW) {
-         hW("Loading");
-         const OW = kW(yW, WW),
-           mW = HW !== eW.current ? HW : void 0;
-         ZW.e.updateSchematic(SW, OW, mW, iW).then((iW => {
-           let {
-             customTexturePackKey: mW
-           } = iW;
-           hW("Success"), pW("customTexturePackKey", mW), dW.current = OW, eW.current = void 0, nW(void 0), !WW || yW.gamePublished || sW || AW.g.showGamePublished(yW.name, CW()), setTimeout((() => {
-             pW("gamePublished", WW), hW("Enter")
-           }), 1e3)
-         })).catch((WW => {
-           if (WW instanceof PW.c && WW.errorMessageForUser === LW.A && void 0 === iW) return hW("Enter"), void oW(!0);
-           var OW;
-           (console.error("Failed to save schematic:", WW), hW("Error"), WW instanceof PW.c && WW.errorMessageForUser) && lW.NotificationProvider.showAlertPopup({
-             title: "worldBuilder:changesNotSaved",
- ... (10 more removed lines; see GitHub link above)
+   function xC(CC, DC) {
+     const lC = CC.reduce(((CC, DC) => CC + DC), 0);
+     if (0 === lC) return null;
+     let oC = lC;
+     const aC = CC.map(((CC, DC) => {
+       const aC = {
+         minute: DC,
+         percent: oC / lC * 100,
+         sessions: oC
+       };
+       return oC -= CC, aC
+     }));
+     return {
+       totalSessions: lC,
+       maxBucketMinute: DC,
+       points: aC
+ ... (117 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1940-L1967` → after: `L31787-L31823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31787-L31823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31787-L31823) · [Before (L1940-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1940-L1967)

```diff
-       return {
-         schematicData: yW,
-         updateSchematicData: pW,
-         setTexturePack: nW,
-         initializeTexturePack: fW,
-         updateState: JW,
-         formEnabled: vW,
-         publishFormEnabled: DW,
-         hasUnsavedChanges: VW,
-         publishSuspendedUntil: gW,
-         canEditSourceWorld: !MW,
-         saveSchematic: XW,
-         unpublishSchematic: function() {
-           lW.NotificationProvider.showPromptPopup({
-             icon: "rocket-launch",
-             title: "worldBuilder:unpublishAsGameConfirmTitle",
- ... (12 more removed lines; see GitHub link above)
+     }), []), (0, oC.useEffect)((() => {
+       DC || (QC.current.eK.clear(), LC(!1))
+     }), [DC, LC]);
+     const rC = CC => {
+       const DC = QC.current,
+         lC = Math.min(cC, Math.max(0, (CC - DC.lastTimeMs) / 1e3));
+       DC.lastTimeMs = CC;
+       const {
+         eK: oC,
+         flyAccel: KC
+       } = DC, LC = (oC.has("forward") ? 1 : 0) - (oC.has("backward") ? 1 : 0), hC = (oC.has("right") ? 1 : 0) - (oC.has("left") ? 1 : 0), kC = 0 !== LC || 0 !== hC;
+       kC ? oC.has("sprint") && (DC.isRunning = !0) : DC.isRunning = !1;
+       const yC = oC.has("jump") ? 1 : oC.has("crouch") ? -1 : 0,
+         iC = 0 !== yC && yC !== DC.verticalDirection;
+       DC.verticalDirection = yC;
+       const XC = (0, aC.i)(KC, kC, yC, iC, lC * PC.c.clientTicksPerSecond);
+ ... (21 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1969-L1978` → after: `L31825-L31828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31825-L31828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31825-L31828) · [Before (L1969-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1969-L1978)

```diff
-         editSourceWorld: function() {
-           hW("Loading"), xW.b.getSourceWorld(yW.schematicId).then((WW => {
-             tW.gameBridge.send("leaveGame", {
-               reloadPath: "/"
-             }), (0, wW.l)("other"), YW((0, EW.e)("classic", WW)), null === sW || void 0 === sW || sW()
-           })).catch((WW => {
-             console.error("Failed to get source world:", WW), hW("Error"), setTimeout((() => {
-               hW("Enter")
-             }), 1e3)
-           }))
+         onKeyUp: CC => {
+           if (hC("Zoom", CC.code)) return void LC(!1);
+           const DC = kC(CC.code, lC);
+           null !== DC && (CC.preventDefault(), QC.current.eK.delete(DC))
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1980-L1983` → after: `L31830-L31831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31830-L31831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31830-L31831) · [Before (L1980-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1980-L1983)

```diff
-         playGame: function() {
-           tW.gameBridge.send("leaveGame", {
-             reloadPath: "/"
-           }), YW(CW()), null === sW || void 0 === sW || sW()
+         onBlur: () => {
+           QC.current.eK.clear(), LC(!1)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L1987-L2032` → after: `L31835-L31844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31835-L31844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31835-L31844) · [Before (L1987-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L1987-L2032)

```diff
-   },
-   5713: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => NW,
-       e: () => xW,
-       i: () => cW,
-       m: () => AW,
-       o: () => wW,
-       p: () => lW
-     });
-     var mW = OW(5721),
-       EW = OW(5725);
-     const NW = !1,
-       PW = mW.h.map((WW => {
-         const iW = [];
-         for (let NW = 1; NW <= WW.reach; NW++) iW.push(EW.j[(0, mW.d)(WW.source, NW)].id);
- ... (30 more removed lines; see GitHub link above)
+   }
+ }, 6245: (CC, DC, lC) => {
+   lC.d(DC, {
+     e: () => vC
+   });
+   var oC = lC(6251),
+     aC = lC(1321),
+     PC = lC(1237);
+   const AC = ["plays", "uniquePlayers", "totalDurationMs", "playtimeSamples", "sessionsPerPlayer"];
+   const KC = ["plays", "uniquePlayers", "sessionMs", "gamesWithData"];
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2034-L2035` → after: `L31846-L31856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31846-L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31846-L31856) · [Before (L2034-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L2034-L2035)

```diff
-     function cW(WW) {
-       return PW.find((iW => iW.name === WW))
+   function LC(CC) {
+     return null !== CC && "object" === typeof CC && "p20" in CC && "p50" in CC && "p80" in CC
+   }
+   const vC = new class {
+     async makeStudioApiRequest(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+           retries: 0,
+           minTimeout: 3e3
+         };
+       return await (0, PC.postJsonWithMetricsCookiesAndJsonResponse)(`${aC.clientSideServerUrls.indexUrl}${CC}`, lC, oC, DC.getMetricsCookies())
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2037-L2039` → after: `L31858-L31870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31858-L31870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31858-L31870) · [Before (L2037-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L2037-L2039)

```diff
- 
-     function wW(WW) {
-       return null === WW ? void 0 : LW.get(WW)
+     async getGameStats(CC, DC) {
+       const lC = {
+           gameAnalyticsId: DC
+         },
+         oC = await this.makeStudioApiRequest("/index/studio/get-game-stats", CC, lC);
+       if (! function(CC) {
+           var DC, lC, oC, aC;
+           return "string" === typeof(null === CC || void 0 === CC ? void 0 : CC.endDay) && "number" === typeof(null === (DC = CC.rankingWindow) || void 0 === DC ? void 0 : DC.uniquePlayers) && "number" === typeof(null === (lC = CC.rankingWindow) || void 0 === lC ? void 0 : lC.act … [truncated]
+             var lC;
+             return Array.isArray(null === (lC = CC[DC]) || void 0 === lC ? void 0 : lC.data) && CC[DC].data.length === CC.plays.data.length
+           }))
+         }(oC)) throw new Error("Malformed studio game stats response");
+       return oC
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2041-L2044` → after: `L31872-L32035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31872-L32035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L31872-L32035) · [Before (L2041-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L2041-L2044)

```diff
-     const tW = new Uint8Array(65536);
-     for (const [bW, jW] of LW) tW[bW] = "source" === jW.state ? 1 : 2;
-     const ZW = new Map;
-     for (const bW of PW) ZW.set(bW.stillId, bW.family);
+     async getGameCcu(CC, DC, lC) {
+       const oC = {
+           gameAnalyticsId: DC,
+           period: lC
+         },
+         aC = await this.makeStudioApiRequest("/index/studio/get-game-ccu", CC, oC);
+       if (! function(CC) {
+           var DC;
+           return "number" === typeof(null === CC || void 0 === CC ? void 0 : CC.ccuEndBucketMs) && "number" === typeof CC.bucketMinutes && Array.isArray(null === (DC = CC.ccu) || void 0 === DC ? void 0 : DC.data)
+         }(aC)) throw new Error("Malformed studio game ccu response");
+       return aC
+     }
+     async getGameCustomEvents(CC, DC) {
+       const lC = {
+         gameAnalyticsId: DC
+       };
+ ... (148 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2046-L2048` → after: `L32037-L32067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32037-L32067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L32037-L32067) · [Before (L2046-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L2046-L2048)

```diff
-     function xW(WW) {
-       var iW, OW;
-       return null !== (iW = null === (OW = wW(WW)) || void 0 === OW ? void 0 : OW.kind.family) && void 0 !== iW ? iW : lW(WW)
+   function aC(CC) {
+     return null === oC ? Array.from(CC) : Array.from(oC.segment(CC), (CC => {
+       let {
+         segment: DC
+       } = CC;
+       return DC
+     }))
+   }
+ }, 7666: (CC, DC, lC) => {
+   lC.d(DC, {
+     d: () => cC,
+     g: () => aC,
+     i: () => hC
+   });
+   var oC = lC(7668);
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2051-L2053` → after: `L32071-L32208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32071-L32208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L32071-L32208) · [Before (L2051-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L2051-L2053)

```diff
-     function lW(WW) {
-       var iW;
-       return null === WW ? null : null !== (iW = ZW.get(WW)) && void 0 !== iW ? iW : null
+   function hC(CC, DC, lC, oC) {
+     let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+     CC.eo = DC ? Math.min(CC.eo + AC / PC * aC, AC) : 0, 0 === lC ? CC.qo = 0 : oC ? CC.qo = aC : CC.qo += aC;
+     const cC = Math.min(CC.qo, PC) / PC,
+       hC = (KC + cC * LC) * lC;
+     return CC.yVelocity *= Math.pow(vC, aC), Math.abs(CC.yVelocity) < bC && (CC.yVelocity = 0), hC
+   }
+ }, 7713: (CC, DC, lC) => {
+   lC.d(DC, {
+     d: () => oC,
+     f: () => PC,
+     g: () => aC,
+     k: () => AC,
+     l: () => LC,
+     p: () => KC
+   });
+ ... (122 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2055` → after: `L32210-L32221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32210-L32221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L32210-L32221) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L2055)

```diff
-     EW.j.Obsidian.id, EW.j["Messy Stone"].id;
+     startChunk(CC) {
+       this.baseEpochMs = CC, this.view.setUint32(0, aC, !0), this.view.setUint8(4, PC), this.view.setFloat64(5, CC, !0), this.length = KC
+     }
+     timeUnits(CC) {
+       return Math.max(0, Math.round((CC - this.baseEpochMs) * nC))
+     }
+     reserve(CC) {
+       if (this.length + CC <= this.buffer.byteLength) return;
+       const DC = new ArrayBuffer(2 * this.buffer.byteLength);
+       new Uint8Array(DC).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = DC, this.view = new DataView(DC)
+     }
+   }
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2057-L2066` → after: `L32223-L32283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32223-L32283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L32223-L32283) · [Before (L2057-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L2057-L2066)

```diff
-     function AW() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
-         let WW = 0;
-         for (const iW of PW) WW = Math.max(WW, iW.stillId, iW.sourceId, iW.fallingId, ...iW.flowingIds);
-         return WW
-       }() + 1;
-       const iW = new Uint8Array(WW);
-       for (const OW of PW) {
-         const mW = ("water" === OW.family ? 1 : 2) << 4;
-         for (const EW of [OW.stillId, OW.sourceId, OW.fallingId, ...OW.flowingIds]) EW < WW && (iW[EW] = mW)
+   function BC(CC) {
+     const DC = new DataView(CC),
+       lC = CC.byteLength < KC ? 0 : DC.getUint8(4);
+     if (lC < AC || lC > PC || DC.getUint32(0, !0) !== aC) throw new Error(`Not a version ${AC}-${PC} replay telemetry chunk`);
+     const jC = DC.getFloat64(5, !0),
+       SC = {
+         baseEpochMs: jC,
+         inputRecorded: lC >= 2,
+         frames: [],
+         states: [],
+         events: [],
+         actions: [],
+         keys: []
+       },
+       BC = CC => jC + DC.getUint32(CC, !0) / nC;
+     let sC = KC;
+ ... (45 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2070-L2071` → after: `L32286-L32326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32286-L32326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/120.js#L32286-L32326) · [Before (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/120.js#L2070-L2071)

```diff
-   },
-   5701: () => {}
+     return SC
+   }
+ }, 7668: (CC, DC, lC) => {
+   lC.d(DC, {
+     c: () => AC,
+     d: () => aC,
+     g: () => LC,
+     i: () => PC,
+     j: () => vC,
+     k: () => oC,
+     l: () => KC
+   });
+   let oC = function(CC) {
+       return CC[CC.DEFAULT = 0] = "DEFAULT", CC[CC.BOAT = 1] = "BOAT", CC[CC.GLIDER = 2] = "GLIDER", CC[CC.BALLOON = 3] = "BALLOON", CC[CC.SLEEPING = 4] = "SLEEPING", CC[CC.RIDING_MOB = 5] = "RIDING_MOB", CC[CC.CAR = 6] = "CAR", CC[CC.HOVERCRAFT = 7] = "HOVERCRAFT", CC
+     }({}),
+     aC = function(CC) {
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L4)

```diff
-   37497: (WW, iW, OW) => {
+   6083: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L6)

```diff
-       b: () => cW
+       c: () => cC,
+       g: () => bC,
+       h: () => hC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L8)

```diff
-     var mW = OW(1089),
+     lC(6087);
+     var oC = lC(1312),
+       aC = lC(1214),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L14-L17) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L10-L12)

```diff
-       NW = OW(62),
-       PW = OW(5277),
-       LW = OW(1283);
+       AC = lC(1621),
+       KC = (lC(81), lC(5380)),
+       LC = lC(1581),
+       vC = lC(1431);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L21-L26) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L16-L17)

```diff
-         locked: iW,
-         children: OW
+         children: DC,
+         label: lC,
+         className: aC,
+         circleInfoText: KC,
+         disabled: bC,
+         onLabelClick: cC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19-L25` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L28-L32) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L19-L25)

```diff
-       const mW = (0, NW.useRef)(null),
-         cW = (0, PW.d)(mW, "y");
-       return (0, LW.jsx)("div", {
-         ref: mW,
-         className: EW()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: cW.before,
-           CreateCustomLobbyBodyMoreBelow: cW.after
+       const {
+         t: hC
+       } = (0, oC.E)(), kC = (0, vC.jsxs)("div", {
+         className: PC()("Label", {
+           ClickableLabel: void 0 !== cC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27-L28` → after: `L34-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L34-L50) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L27-L28)

```diff
-         "data-pad-ignore": iW || void 0,
-         children: OW
+         onClick: cC,
+         children: [hC(lC), KC && (0, vC.jsx)(LC.b, {
+           name: "circle-info"
+         })]
+       });
+       return (0, vC.jsxs)("div", {
+         className: PC()("LabeledInput", {
+           [aC]: aC,
+           DisabledLabelInput: bC
+         }),
+         children: [KC && (0, vC.jsx)(AC.f, {
+           tooltipInner: (0, vC.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: hC(KC)
+           }),
+           children: kC
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L51-L64` → after: `L55-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L55-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L55-L73) · [Before (L51-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L51-L64)

```diff
-       const iW = {
-         requested: !1,
-         closed: !1
-       };
-       LW.NotificationProvider.showCustomPopup({
-         body: OW => (0, AW.jsx)(jW, {
-           flow: iW,
-           close: OW,
-           ...WW
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           iW.closed = !0, iW.requested || (0, lW.g)()
-         }
+       let {
+         checked: DC,
+         setChecked: lC,
+         disabled: oC = !1
+       } = CC;
+       return (0, vC.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": oC || void 0,
+         onClick: CC => {
+           oC || lC(!DC)
+         },
+         children: (0, vC.jsx)(KC.c, {
+           checked: DC,
+           onChange: CC => {
+             lC(CC.target.checked)
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L70-L75` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L79-L81) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L70-L75)

```diff
-         flow: iW,
-         close: OW,
-         onCreating: LW,
-         onCreated: bW,
-         onFailedClosed: jW,
-         join: UW
+         checked: DC,
+         setChecked: lC,
+         disabled: oC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L77-L166` → after: `L83-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L83-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L83-L97) · [Before (L77-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L77-L166)

```diff
-       const {
-         t: kW
-       } = (0, PW.B)(), [sW, MW] = (0, EW.useState)(mW.C), [KW, SW] = (0, EW.useState)(!1), [YW, yW] = (0, EW.useState)(""), TW = (0, ZW.c)();
-       (0, EW.useEffect)((() => {
-         (0, lW.p)()
-       }), []);
-       const JW = WW => ({
-         isEnabled: () => sW.plugins[WW],
-         WK: iW => {
-           (0, lW.k)({
-             plugin: WW,
-             enabled: iW
-           }), MW({
-             ...sW,
-             plugins: {
-               ...sW.plugins,
- ... (74 more removed lines; see GitHub link above)
+       return (0, vC.jsx)("div", {
+         className: PC()("SwitchContainer", {
+           SwitchContainerDisabled: oC
+         }),
+         onClick: () => {
+           oC || lC(!DC)
+         },
+         children: (0, vC.jsx)(KC.c, {
+           className: "SwitchCheckbox",
+           checked: DC,
+           onChange: CC => {
+             lC(CC.target.checked)
+           },
+           disabled: !!oC
+         })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L170` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L101) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L170)

```diff
-   5706: (WW, iW, OW) => {
+   6092: (CC, DC, lC) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L172` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L103) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L172)

```diff
-       b: () => wW
+       c: () => vC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L174` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L105) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L174)

```diff
-     var mW = OW(1089),
+     var oC = lC(1214),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L176-L179` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L107-L110) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L176-L179)

```diff
-       NW = OW(5318),
-       PW = OW(1172),
-       LW = OW(1283);
-     const cW = [...NW.n, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       PC = lC(5671),
+       AC = lC(1312),
+       KC = lC(1431);
+     const LC = [...PC.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L187` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L118) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L187)

```diff
-       } = (0, PW.B)(), wW = WW.advancedMode ? cW.map((iW => [iW, WW.callbacks[iW]])) : NW.n.map((iW => [iW, WW.callbacks[iW]])), ZW = (0, LW.jsx)("div", {
+       } = (0, AC.E)(), vC = CC.advancedMode ? LC.map((DC => [DC, CC.callbacks[DC]])) : PC.l.map((DC => [DC, CC.callbacks[DC]])), cC = (0, KC.jsx)("div", {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L200` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L131) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L200)

```diff
-       return OW ? ZW : (0, LW.jsxs)("div", {
+       return lC ? cC : (0, KC.jsxs)("div", {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L214` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L145) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L214)

```diff
-           WK: mW
+           fn: oC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L220` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L151) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L220)

```diff
-       } = (0, PW.B)(), wW = OW();
+       } = (0, AC.E)(), vC = lC();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L234` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L165) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L234)

```diff
-             src: `/textures/games/classic/customGames/${iW}.png`,
+             src: `/textures/games/classic/customGames/${DC}.png`,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L271` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L202) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L271)

```diff
-   37489: (WW, iW, OW) => {
+   6114: (CC, DC, lC) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L273-L274` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L204) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L273-L274)

```diff
-       c: () => wW,
-       f: () => tW
+       d: () => vC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L276-L277` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L206) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L276-L277)

```diff
-     OW(62);
-     var mW = OW(1089),
+     var oC = lC(1214),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L279-L282` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L208-L210) · [Before (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L279-L282)

```diff
-       NW = OW(5318),
-       PW = OW(327),
-       LW = OW(1172),
-       cW = OW(1283);
+       PC = lC(1312),
+       AC = lC(1581),
+       KC = lC(1431);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L286-L289` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L214-L215) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L286-L289)

```diff
-         value: iW,
-         onChange: OW,
-         showAll: mW,
-         disabled: wW = !1
+         textKey: DC,
+         allowed: lC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L293` → after: `L219-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L219-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L219-L404) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L293)

```diff
-       } = (0, LW.B)();
+       } = (0, PC.E)();
+       return (0, KC.jsxs)("li", {
+         className: aC()("PolicyListItem", lC ? "Allowed" : "NotAllowed"),
+         children: [(0, KC.jsx)(AC.b, {
+           name: lC ? "check" : "x"
+         }), (0, KC.jsx)("span", {
+           children: oC(DC)
+         })]
+       })
+     }
+ 
+     function vC(CC) {
+       let {
+         allowed: DC,
+         notAllowed: lC
+       } = CC;
+ ... (170 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L295-L296` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L406-L407) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L295-L296)

```diff
-         className: EW()("BloxdForm GamemodeForm", {
-           BasicOptions: !mW
+         className: kC()("ManageCard", {
+           ManageCardDisabled: oC
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L299-L300` → after: `L440-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L440-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L440-L468) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L299-L300)

```diff
-           className: "SectionTitle",
-           children: tW("classic:defaultGamemode")
+           className: "ManageStackedFieldLabel",
+           children: DC
+         }), oC, lC && (0, EC.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: lC
+         })]
+       })
+     }
+ 
+     function wC(CC) {
+       let {
+         label: DC,
+         caption: lC,
+         disabled: oC,
+         children: aC
+       } = CC;
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L302-L307` → after: `L470-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L470-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L470-L649) · [Before (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L302-L307)

```diff
-           className: "SectionBody",
-           children: NW.M.map((WW => mW || (0, NW.D)(WW) ? (0, cW.jsx)("button", {
-             type: "button",
-             className: EW()("WorldGamemode", {
-               Selected: iW === WW
-             }),
+           className: "ManageFieldControl",
+           children: aC
+         })]
+       })
+     }
+ 
+     function uC(CC) {
+       var DC, lC;
+       let {
+         schematicData: oC,
+         updateSchematicData: aC,
+         publishFormEnabled: PC,
+         formEnabled: AC
+       } = CC;
+       const {
+         t: LC
+ ... (164 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L309-L316` → after: `L651-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L651-L653) · [Before (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L309-L316)

```diff
-             onClick: () => {
-               OW(WW)
-             },
-             style: {
-               "--background-image": `url(${PW.s[WW]})`
-             },
-             children: PW.p[WW]
-           }, WW) : null))
+             advancedMode: !0,
+             hideWrapper: !0
+           })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L323-L328` → after: `L711-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L711-L714) · [Before (L323-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L323-L328)

```diff
-         mapTypes: iW,
-         value: OW,
-         onChange: mW,
-         showAll: wW,
-         disabled: tW = !1,
-         children: ZW
+         schematicId: lC,
+         hasReadUploadPolicy: aC,
+         onPolicyValidationError: LC,
+         onThumbnailReady: vC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L332` → after: `L718-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L718-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L718-L742) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L332)

```diff
-       } = (0, LW.B)();
+       } = (0, KC.E)(), [QC, rC] = (0, oC.useState)(null), [yC, iC] = (0, oC.useState)(""), [XC, RC] = (0, oC.useState)(""), [xC, nC] = (0, oC.useState)(!0), [wC, uC] = (0, oC.useState)(!1), jC = (0, oC.useRef)(!1), [SC, BC] = (0, oC.useState)(null), [sC, ZC] = (0, oC.useState)(!1 … [truncated]
+         getRootProps: IC,
+         getInputProps: eC,
+         isDragActive: qC
+       } = (0, TC.d)({
+         accept: {
+           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
+         },
+         multiple: !1,
+         onDrop: async CC => {
+           if (0 === CC.length) return;
+           const DC = CC[0],
+             lC = ++MC.current;
+           BC(null), ZC(!1), rC(null), iC(DC.name);
+           try {
+             const CC = await tC(DC);
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L334-L335` → after: `L744-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L744-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L744-L900) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L334-L335)

```diff
-         className: EW()("BloxdForm MapTypeForm", {
-           BasicOptions: !wW
+         className: "ThumbnailUploadContainer",
+         children: [(0, EC.jsxs)("div", {
+           ...IC({
+             className: kC()("ThumbnailUploadDropzone", {
+               ActiveDrag: qC,
+               ValidationError: mC
+             })
+           }),
+           children: [(0, EC.jsx)("input", {
+             ...eC()
+           }), !qC && VC ? (0, EC.jsxs)(EC.Fragment, {
+             children: [(0, EC.jsxs)("div", {
+               className: "ThumbnailAspectPreviews",
+               children: [(0, EC.jsxs)("div", {
+                 className: "ThumbnailAspectPreview",
+                 children: [(0, EC.jsx)("div", {
+ ... (141 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L338-L339` → after: `L975-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L975-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L975-L986) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L338-L339)

```diff
-           className: "SectionTitle",
-           children: xW("customLobby:mapType")
+           className: "ThumbnailDeleteConfirmTitle",
+           children: aC("thumbnail:deleteThumbnail")
+         }), (0, EC.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmImageContainer",
+           children: [null !== DC && (0, EC.jsx)("img", {
+             className: "ThumbnailDeleteConfirmImage",
+             src: DC,
+             alt: lC
+           }), (0, EC.jsx)("div", {
+             className: "ThumbnailGridItemLabel",
+             children: lC
+           })]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L342-L345` → after: `L1226-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1226-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L1226-L1402) · [Before (L342-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L342-L345)

```diff
-           children: iW.map((WW => wW || (0, NW.F)(WW) ? (0, cW.jsx)("button", {
-             type: "button",
-             className: EW()("MapType", {
-               Selected: OW === WW
+           children: [xC.length > 0 && (0, EC.jsx)(gC, {
+             rejectedThumbnails: xC,
+             isAcknowledging: jC,
+             onAcknowledge: async function() {
+               SC(!0);
+               const CC = await Promise.allSettled(xC.map((CC => {
+                 let {
+                   thumbnail: DC
+                 } = CC;
+                 return BC.e.deleteSchematicThumbnail(rC, pC(DC))
+               })));
+               if (!iC.current) return;
+               SC(!1);
+               const DC = CC.filter((CC => "rejected" === CC.status));
+               DC.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", DC), VC({
+                 text: QC("thumbnail:failedToHideRejections"),
+ ... (161 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L349` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L1405) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L349)

```diff
-               mW(WW)
+               yC && (vC(null), lC(null), cC(null))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L351-L356` → after: `L1407-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1407-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L1407-L1466) · [Before (L351-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L351-L356)

```diff
-             style: {
-               "--background-image": `url(${PW.j[WW]})`
-             },
-             children: PW.h[WW]
-           }, WW) : null))
-         }), ZW]
+             children: (0, EC.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(DD.p).map((CC => (0, EC.jsx)(oD.e, {
+             id: CC,
+             isSelected: CC === LC,
+             setSelected: XC,
+             disabled: !yC
+           }, CC)))]
+         }), LC === DD.p.CUSTOM && (0, EC.jsx)(aD.e, {
+           folderName: bC,
+           onTexturePackUpdated: XC,
+           disabled: !yC,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+ ... (44 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L360-L361` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/121.js#L1977) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/121.js#L360-L361)

```diff
-   5701: () => {},
-   37480: () => {}
+   6087: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L4)

```diff
-   42593: (WW, iW, OW) => {
+   38420: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L10)

```diff
-       c: () => lW,
-       g: () => wW,
-       i: () => ZW,
-       l: () => tW,
-       m: () => xW
+       e: () => LC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L12-L40` → after: `L8-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L8-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L8-L95) · [Before (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L12-L40)

```diff
-     var mW = OW(1217),
-       EW = OW(3083),
-       NW = OW(38333),
-       PW = OW(38702);
-     class LW {
-       constructor(WW, iW) {
-         this.pose = WW, this.nodes = void 0, this.nodes = WW.boneNames.map((WW => iW.get(WW)))
-       }
-       write(WW) {
-         this.pose.pose(WW), (0, PW.s)(this.pose, this.nodes)
-       }
-     }
- 
-     function cW(WW) {
-       WW.unfreezeWorldMatrix();
-       for (const iW of WW.getChildren()) cW(iW)
- ... (13 more removed lines; see GitHub link above)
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
+         ref: oC,
+         className: aC()("CreateCustomLobbyBody", {
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L43-L126` → after: `L98-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L98-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L98-L167) · [Before (L43-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L43-L126)

```diff
-       for (const NW of LW.rootNodes) cW(NW);
-       return LW
-     }
- 
-     function tW(WW, iW) {
-       WW.isVisible = iW;
-       for (const OW of WW.getChildMeshes()) OW.isVisible = iW
-     }
- 
-     function ZW(WW) {
-       const iW = new Map;
-       for (const OW of WW.getNodes()) iW.set(OW.name, OW);
-       return iW
-     }
- 
-     function xW(WW, iW, OW, mW) {
- ... (68 more removed lines; see GitHub link above)
+       return (0, QC.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, QC.jsx)("div", {
+           className: "CreateCustomLobbyTitleContainer",
+           children: (0, QC.jsx)("div", {
+             className: "CreateCustomLobbyTitle",
+             children: XC("homePage:myWorld")
+           })
+         }), (0, QC.jsx)(LC.e, {
+           locked: xC,
+           children: (0, QC.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, QC.jsx)(hC.e, {
+               value: RC.defaultGamemode,
+               onChange: CC => {
+                 (0, oC.A)(CC) && CC !== RC.defaultGamemode && ((0, kC.h)({
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L129` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L170) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L129)

```diff
-   40011: (WW, iW, OW) => {
+   6092: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L131` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L172) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L131)

```diff
-       b: () => xW
+       c: () => vC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L133-L161` → after: `L174-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L174-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L174-L250) · [Before (L133-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L133-L161)

```diff
-     var mW = OW(38379),
-       EW = OW(38493),
-       NW = OW(38472),
-       PW = OW(38405),
-       LW = OW(38388);
- 
-     function cW(WW) {
-       return `\n\t\t\t\t${(0,LW.v)(WW,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, LW.B)(WW, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, LW.B)(WW, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, LW.m)(WW, "mat2", "c", "s", "-s", "c")
- ... (13 more removed lines; see GitHub link above)
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(5671),
+       AC = lC(1312),
+       KC = lC(1431);
+     const LC = [...PC.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function vC(CC) {
+       const {
+         disabled: DC,
+         hideWrapper: lC
+       } = CC, {
+         t: oC
+       } = (0, AC.E)(), vC = CC.advancedMode ? LC.map((DC => [DC, CC.callbacks[DC]])) : PC.l.map((DC => [DC, CC.callbacks[DC]])), cC = (0, KC.jsx)("div", {
+         className: aC()("PluginsGrid", {
+           SectionBody: !lC
+ ... (61 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L164-L169` → after: `L253-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L253-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L253-L259) · [Before (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L164-L169)

```diff
-         x: 0,
-         y: 0,
-         z: 0,
-         mZ(WW, iW) {
-           return this.x = WW[iW], this.y = WW[iW + 1], this.z = WW[iW + 2], this
-         }
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L172-L204` → after: `L262-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L262-L269) · [Before (L172-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L172-L204)

```diff
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (WW, iW) => ({
-           ...(0, mW.c)("CAPE"),
-           BLOXD_CAPE_BONES: `${WW}`,
-           BLOXD_CAPE_MAX_Y: (0, EW.ob)(iW)
-         }),
-         getUniforms(WW) {
-           return (0, NW.e)(function(WW) {
-             const iW = [];
-             for (let OW = 0; OW < WW; OW++) iW.push({
-               name: `skele${OW}`,
-               type: "highp vec3"
-             });
-             return iW
- ... (17 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L206` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L271) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L206)

```diff
-   39915: (WW, iW, OW) => {
+   38412: (CC, DC, lC) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L317-L616` → after: `L276-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L276-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L276-L358) · [Before (L317-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L317-L616)

```diff
-     var mW = OW(41782),
-       EW = OW(42612),
-       NW = OW(42652),
-       PW = OW(42616),
-       LW = OW(38995),
-       cW = OW(39004),
-       wW = OW(39009),
-       tW = OW(39011),
-       ZW = OW(38464),
-       xW = OW(38427),
-       lW = OW(38431),
-       AW = OW(42623),
-       bW = OW(38405),
-       jW = OW(38419),
-       UW = OW(38388);
- 
- ... (284 more removed lines; see GitHub link above)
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
+ ... (67 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L618-L894` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/122.js#L360-L361) · [Before (L618-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/122.js#L618-L894)

```diff
-   42650: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => tW,
-       d: () => ZW,
-       e: () => xW
-     });
-     var mW = OW(42635),
-       EW = OW(41582),
-       NW = OW(41818),
-       PW = OW(41929),
-       LW = OW(42641),
-       cW = OW(41927),
-       wW = OW(38562);
-     class tW extends PW.b {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (WW, iW) => {
- ... (261 more removed lines; see GitHub link above)
+   6087: () => {},
+   38397: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L4)

```diff
-   40312: (WW, iW, OW) => {
+   6137: (CC, DC) => {
+     DC.b = function(CC, DC) {
+       if (CC && DC) {
+         var lC = Array.isArray(DC) ? DC : DC.split(","),
+           oC = CC.name || "",
+           aC = (CC.type || "").toLowerCase(),
+           PC = aC.replace(/\/.*$/, "");
+         return lC.some((function(CC) {
+           var DC = CC.trim().toLowerCase();
+           return "." === DC.charAt(0) ? oC.toLowerCase().endsWith(DC) : DC.endsWith("/*") ? PC === DC.replace(/\/.*$/, "") : aC === DC
+         }))
+       }
+       return !0
+     }
+   },
+   6126: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L6-L7` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L21) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L7)

```diff
-       d: () => LW,
-       f: () => NW
+       d: () => kD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L9-L14` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L23-L25) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L9-L14)

```diff
-     var mW = OW(2780);
-     let EW = null;
- 
-     function NW(WW) {
-       return null !== EW && WW === EW
-     }
+     var oC = lC(81),
+       aC = lC(6128),
+       PC = lC.n(aC);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L16-L58` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L27-L34) · [Before (L16-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L16-L58)

```diff
-     function PW() {
-       this.Qq = !1, this.stopPropagation = !1, this.xR = !1, this.disabled = !1
-     }
-     class LW {
-       constructor(WW, iW) {
-         this.version = "0.7.0";
-         var OW = Object.assign({}, new PW, iW || {});
-         this.element = WW || document, this.Qq = !!OW.Qq, this.stopPropagation = !!OW.stopPropagation, this.xR = !!OW.xR, this.disabled = !!OW.disabled, this.filterEvents = (WW, iW) => !0, this.ignoreEvent = WW => !1, this.down = new mW.EventEmitter, this.up = new mW.EventEmitter … [truncated]
-           dx: 0,
-           dy: 0,
-           diW: 0,
-           eiW: 0,
-           viW: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
- ... (27 more removed lines; see GitHub link above)
+     function AC(CC, DC, lC, oC) {
+       return new(lC || (lC = Promise))((function(aC, PC) {
+         function AC(CC) {
+           try {
+             LC(oC.next(CC))
+           } catch (DC) {
+             PC(DC)
+           }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L67-L69` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L37-L43) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L67-L69)

```diff
-     function cW(WW) {
-       for (var iW in WW) WW[iW] = 0
-     }
+         function KC(CC) {
+           try {
+             LC(oC.throw(CC))
+           } catch (DC) {
+             PC(DC)
+           }
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L71-L78` → after: `L45-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L45-L52) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L71-L78)

```diff
-     function wW(WW) {
-       window.addEventListener("keydown", jW.bind(null, WW, !0), !1), window.addEventListener("keyup", jW.bind(null, WW, !1), !1);
-       var iW = {
-         passive: !0
-       };
-       WW.element.addEventListener("touchstart", lW.bind(void 0, WW), {
-         passive: !1
-       }), WW.element.addEventListener("touchend", bW.bind(void 0, WW), iW), WW.element.addEventListener("mousedown", UW.bind(null, WW, !0), iW), window.document.addEventListener("mouseup", UW.bind(null, WW, !1), iW), WW.element.addEventListener("touchmove", kW.bind(null, WW), iW) … [truncated]
+         function LC(CC) {
+           var DC;
+           CC.done ? aC(CC.value) : (DC = CC.value, DC instanceof lC ? DC : new lC((function(CC) {
+             CC(DC)
+           }))).then(AC, KC)
+         }
+         LC((oC = oC.apply(CC, DC || [])).next())
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L85-L86` → after: `L56-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L56-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L56-L71) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L85-L86)

```diff
-       iW.preventDefault(), AW(iW)
-     }
+       var lC, oC, aC, PC, AC = {
+         label: 0,
+         sent: function() {
+           if (1 & aC[0]) throw aC[1];
+           return aC[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return PC = {
+         next: KC(0),
+         throw: KC(1),
+         return: KC(2)
+       }, "function" === typeof Symbol && (PC[Symbol.iterator] = function() {
+         return this
+       }), PC;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L88-L96` → after: `L73-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L73-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L73-L127) · [Before (L88-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L88-L96)

```diff
-     function AW(WW) {
-       let iW = !1;
-       for (let OW = 0; OW < WW.touches.length; ++OW)
-         if (WW.touches[OW].identifier === xW) {
-           iW = !0;
-           break
-         } if (!iW) {
-         const iW = WW.changedTouches[0];
-         tW = iW.clientX, ZW = iW.clientY, xW = iW.identifier
+       function KC(KC) {
+         return function(LC) {
+           return function(KC) {
+             if (lC) throw new TypeError("Generator is already executing.");
+             for (; PC && (PC = 0, KC[0] && (AC = 0)), AC;) try {
+               if (lC = 1, oC && (aC = 2 & KC[0] ? oC.return : KC[0] ? oC.throw || ((aC = oC.return) && aC.call(oC), 0) : oC.next) && !(aC = aC.call(oC, KC[1])).done) return aC;
+               switch (oC = 0, aC && (KC = [2 & KC[0], aC.value]), KC[0]) {
+                 case 0:
+                 case 1:
+                   aC = KC;
+                   break;
+                 case 4:
+                   return AC.label++, {
+                     value: KC[1],
+                     done: !1
+                   };
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L101-L106` → after: `L133-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L133-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L133-L143) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L101-L106)

```diff
-       for (var OW = iW.changedTouches, mW = 0; mW < OW.length; ++mW) OW[mW].identifier === xW && (xW = null)
-     }
- 
-     function jW(WW, iW, OW) {
-       if (!WW.ignoreEvent(OW)) try {
-         yW(WW, OW), iW && OW.isTrusted && !OW.repeat && WW._keyStates[OW.code] && TW(WW, OW.code)
+       var lC = "function" === typeof Symbol && CC[Symbol.iterator];
+       if (!lC) return CC;
+       var oC, aC, PC = lC.call(CC),
+         AC = [];
+       try {
+         for (;
+           (void 0 === DC || DC-- > 0) && !(oC = PC.next()).done;) AC.push(oC.value)
+       } catch (KC) {
+         aC = {
+           error: KC
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L108` → after: `L145-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L145-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L145-L149) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L108)

```diff
-         JW(OW.code, iW, WW, OW)
+         try {
+           oC && !oC.done && (lC = PC.return) && lC.call(PC)
+         } finally {
+           if (aC) throw aC.error
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L113-L127` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L155-L157) · [Before (L113-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L113-L127)

```diff
-       if (!WW.ignoreEvent(OW)) try {
-         yW(WW, OW)
-       } finally {
-         ! function(WW, iW, OW) {
-           if ("pointerId" in OW)
-             if (iW) {
-               if (null !== WW._touches.currID) return;
-               WW._touches.currID = OW.pointerId
-             } else {
-               if (WW._touches.currID !== OW.pointerId) return;
-               WW._touches.currID = null
-             } var mW = "button" in OW ? OW.button + 1 : 1;
-           JW("Mouse" + mW, iW, WW, OW)
-         }(WW, iW, OW)
-       }
+       if (lC || 2 === arguments.length)
+         for (var oC, aC = 0, PC = DC.length; aC < PC; aC++) !oC && aC in DC || (oC || (oC = Array.prototype.slice.call(DC, 0, aC)), oC[aC] = DC[aC]);
+       return CC.concat(oC || Array.prototype.slice.call(DC))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L131-L159` → after: `L245-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L245-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L245-L266) · [Before (L131-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L131-L159)

```diff
-       var OW = iW.movementX || iW.mozMovementX || 0,
-         mW = iW.movementY || iW.mozMovementY || 0;
-       if (iW.touches && 0 === (OW | mW)) {
-         var EW = function(WW) {
-           AW(WW);
-           for (let iW = 0; iW < WW.changedTouches.length; ++iW)
-             if (WW.changedTouches[iW].identifier == xW) {
-               const OW = WW.changedTouches[iW],
-                 mW = [OW.clientX - tW, OW.clientY - ZW];
-               return tW = OW.clientX, ZW = OW.clientY, mW
-             } return console.error(`Did not find touch id ${xW}`), [0, 0]
-         }(iW);
-         OW = EW[0], mW = EW[1]
-       }
-       WW.bR.dx += OW, WW.bR.dy += mW
-     }
- ... (13 more removed lines; see GitHub link above)
+       var lC = function(CC) {
+         var DC = CC.name;
+         if (DC && -1 !== DC.lastIndexOf(".") && !CC.type) {
+           var lC = DC.split(".").pop().toLowerCase(),
+             oC = bC.get(lC);
+           oC && Object.defineProperty(CC, "type", {
+             value: oC,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
+         }
+         return CC
+       }(CC);
+       if ("string" !== typeof lC.path) {
+         var oC = CC.webkitRelativePath;
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L161-L165` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L268) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L161-L165)

```diff
-       WW.bR.diW += (iW.deltaX || 0) * OW, WW.bR.eiW += (iW.deltaY || 0) * OW, WW.bR.viW += (iW.deltaZ || 0) * OW
-     }
- 
-     function MW(WW, iW) {
-       if (!WW.xR) return iW.preventDefault(), !1
+       return lC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L167-L176` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L270) · [Before (L167-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L167-L176)

```diff
-     var KW = {
-       AltLeft: "altKey",
-       AltRight: "altKey",
-       ControlLeft: "ctrlKey",
-       ControlRight: "ctrlKey",
-       ShiftLeft: "shiftKey",
-       ShiftRight: "shiftKey",
-       MetaLeft: "metaKey",
-       MetaRight: "metaKey"
-     };
+     var hC = [".DS_Store", "Thumbs.db"];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L178-L179` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L272-L273) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L178-L179)

```diff
-     function SW(WW, iW) {
-       return !!WW[KW[iW]] || ("AltRight" === iW || "ControlLeft" === iW) && "function" === typeof WW.getModifierState && !0 === WW.getModifierState("AltGraph")
+     function kC(CC) {
+       return "object" === typeof CC && null !== CC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L182-L193` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L276-L279) · [Before (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L182-L193)

```diff
-     function YW(WW, iW) {
-       for (var OW in WW._modifiersHeldThroughBlur = {}, KW) WW._keyStates[OW] && (WW._modifiersHeldThroughBlur[OW] = !0);
-       iW && iW.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (WW) {
-           return !0
-         }
-       }() && (clearTimeout(WW._blurRelease), WW._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var iW in WW._modifiersHeldThroughBlur = {}, WW._keyStates) WW._keyStates[iW] && !/^Mouse\d/.test(iW) && TW(WW, iW)
-       }), 0))
+     function QC(CC) {
+       return XC(CC.target.files).map((function(CC) {
+         return cC(CC)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L196-L199` → after: `L282-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L282-L296) · [Before (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L196-L199)

```diff
-     function yW(WW, iW) {
-       var OW = WW._modifiersHeldThroughBlur;
-       if (OW && iW.isTrusted && document.hasFocus())
-         for (var mW in OW) delete OW[mW], WW._keyStates[mW] && mW !== iW.code && (SW(iW, mW) || TW(WW, mW))
+     function rC(CC) {
+       return AC(this, void 0, void 0, (function() {
+         return KC(this, (function(DC) {
+           switch (DC.label) {
+             case 0:
+               return [4, Promise.all(CC.map((function(CC) {
+                 return CC.getFile()
+               })))];
+             case 1:
+               return [2, DC.sent().map((function(CC) {
+                 return cC(CC)
+               }))]
+           }
+         }))
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L203-L230` → after: `L300-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L300-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L300-L313) · [Before (L203-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L203-L230)

```diff
-       const OW = {
-           code: iW,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         mW = EW;
-       EW = OW;
-       try {
-         JW(iW, !1, WW, OW)
-       } finally {
-         EW = mW
-       }
-     }
- 
-     function JW(WW, iW, OW, mW) {
-       var EW = OW._keyBindmap[WW];
- ... (12 more removed lines; see GitHub link above)
+       return AC(this, void 0, void 0, (function() {
+         var lC;
+         return KC(this, (function(oC) {
+           switch (oC.label) {
+             case 0:
+               return CC.items ? (lC = XC(CC.items).filter((function(CC) {
+                 return "file" === CC.kind
+               })), "drop" !== DC ? [2, lC] : [4, Promise.all(lC.map(RC))]) : [3, 2];
+             case 1:
+               return [2, iC(EC(oC.sent()))];
+             case 2:
+               return [2, iC(XC(CC.files).map((function(CC) {
+                 return cC(CC)
+               })))]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L232-L233` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L315-L316) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L232-L233)

```diff
-         }(WW, iW, OW, mW)
-       }))), "button" in mW || (OW.Qq && !mW.defaultPrevented && mW.preventDefault(), OW.stopPropagation && mW.stopPropagation()))
+         }))
+       }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L236-L237` → after: `L319-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L319-L322) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L236-L237)

```diff
-     function hW(WW, iW) {
-       return WW ? !iW : iW
+     function iC(CC) {
+       return CC.filter((function(CC) {
+         return -1 === hC.indexOf(CC.name)
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L255-L261` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L325-L329) · [Before (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L255-L261)

```diff
-     function xW() {
-       return {
-         source: null,
-         direction: null,
-         WC: null,
-         timeout: void 0,
-         writtenAngle: null
+     function XC(CC) {
+       if (null === CC) return [];
+       for (var DC = [], lC = 0; lC < CC.length; lC++) {
+         var oC = CC[lC];
+         DC.push(oC)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L266` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L335-L337) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L266)

```diff
-       return ZW.find((iW => null !== iW.source && iW.source === WW))
+       if ("function" !== typeof CC.webkitGetAsEntry) return xC(CC);
+       var DC = CC.webkitGetAsEntry();
+       return DC && DC.isDirectory ? wC(DC) : xC(CC)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L270` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L341-L343) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L270)

```diff
-       clearTimeout(WW.timeout), WW.source = null, WW.direction = null, WW.writtenAngle = null, WW.WC && (WW.WC.style.rotate = "")
+       return CC.reduce((function(CC, DC) {
+         return vC(vC([], LC(CC), !1), LC(Array.isArray(DC) ? EC(DC) : [DC]), !1)
+       }), [])
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L323-L327` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L347-L350) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L323-L327)

```diff
-       for (const iW of ZW) {
-         if (null === iW.source || (0, LW.K)(iW.direction)) continue;
-         const OW = iW.direction - WW;
-         OW !== iW.writtenAngle && (iW.writtenAngle = OW, iW.WC.style.rotate = `${OW}rad`)
-       }
+       var DC = CC.getAsFile();
+       if (!DC) return Promise.reject("".concat(CC, " is not a File"));
+       var lC = cC(DC);
+       return Promise.resolve(lC)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L365-L379` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L354-L358) · [Before (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L365-L379)

```diff
-       const iW = "combat" === WW.kind || "explosion" === WW.kind,
-         OW = null !== UW && null !== WW.writtenAngle && function(WW, iW, OW, mW) {
-           const EW = iW.width / 3.8,
-             NW = (mW ? .7 : .35) * EW + 1,
-             PW = (mW ? .175 : .1) * EW + 1,
-             LW = iW.width / 2 - PW,
-             cW = Math.sin(WW),
-             wW = Math.cos(WW),
-             tW = iW.left + iW.width / 2 + cW * LW,
-             ZW = iW.top + iW.height / 2 - wW * LW,
-             xW = Math.abs(wW) * NW + Math.abs(cW) * PW,
-             lW = Math.abs(cW) * NW + Math.abs(wW) * PW;
-           return OW.some((WW => tW + xW > WW.left - sW && tW - xW < WW.right + sW && ZW + lW > WW.top - sW && ZW - lW < WW.bottom + sW))
-         }(WW.writtenAngle, UW, kW, iW);
-       OW !== WW.away && WW.WC && (WW.away = OW, WW.WC.classList.toggle("SoundCueAway", OW))
+       return AC(this, void 0, void 0, (function() {
+         return KC(this, (function(DC) {
+           return [2, CC.isDirectory ? wC(CC) : uC(CC)]
+         }))
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L384-L416` → after: `L362-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L362-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L362-L394) · [Before (L384-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L384-L416)

```diff
-       var iW;
-       clearTimeout(WW.timeout), null === (iW = WW.fade) || void 0 === iW || iW.cancel(), WW.fade = null, WW.kind = null, WW.writtenAngle = null, WW.away = !1, WW.WC && (WW.WC.className = "SoundCue SoundCueIdle", WW.WC.style.rotate = "")
-     }
- 
-     function YW(WW, iW) {
-       var OW, mW, EW;
-       const NW = performance.now();
-       if (Math.abs((0, PW.y)(KW, iW)) < xW || NW - (null !== (OW = lW.get(WW)) && void 0 !== OW ? OW : -1 / 0) < 250) return;
-       lW.set(WW, NW), null === (mW = jW) || void 0 === mW || mW();
-       const LW = function(WW, iW) {
-           const OW = bW.find((OW => OW.kind === WW && Math.abs((0, PW.y)(OW.direction, iW)) < AW));
-           if (OW) return OW;
-           return bW.find((WW => null === WW.kind)) || bW.reduce(((WW, iW) => iW.shownAt < WW.shownAt ? iW : WW))
-         }(WW, iW),
-         cW = LW.WC;
-       cW && (clearTimeout(LW.timeout), null === (EW = LW.fade) || void 0 === EW || EW.cancel(), LW.kind = WW, LW.direction = iW, LW.shownAt = NW, cW.className = `SoundCue SoundCue-${WW}`, LW.away = !1, yW(LW, KW), MW(LW), LW.fade = cW.animate([{
- ... (17 more removed lines; see GitHub link above)
+       var DC = CC.createReader();
+       return new Promise((function(CC, lC) {
+         var oC = [];
+         ! function aC() {
+           var PC = this;
+           DC.readEntries((function(DC) {
+             return AC(PC, void 0, void 0, (function() {
+               var PC, AC, LC;
+               return KC(this, (function(KC) {
+                 switch (KC.label) {
+                   case 0:
+                     if (DC.length) return [3, 5];
+                     KC.label = 1;
+                   case 1:
+                     return KC.trys.push([1, 3, , 4]), [4, Promise.all(oC)];
+                   case 2:
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L420-L438` → after: `L398-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L398-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L398-L405) · [Before (L420-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L420-L438)

```diff
-       KW = WW;
-       for (const iW of bW) null !== iW.kind && yW(iW, WW)
-     }
-     const JW = (0, mW.memo)((function() {
-         const WW = (0, mW.useRef)(null);
-         return (0, mW.useEffect)((() => {
-           const iW = WW.current,
-             OW = () => {
-               const {
-                 anywhere: WW,
-                 boxes: OW
-               } = (0, cW.b)();
-               iW.classList.toggle("SoundDirectionsHidden", WW), UW = iW.getBoundingClientRect(), kW = OW;
-               for (const iW of bW) MW(iW)
-             };
-           let mW = 0;
- ... (3 more removed lines; see GitHub link above)
+       return AC(this, void 0, void 0, (function() {
+         return KC(this, (function(DC) {
+           return [2, new Promise((function(DC, lC) {
+             CC.file((function(lC) {
+               var oC = cC(lC, CC.fullPath);
+               DC(oC)
+             }), (function(CC) {
+               lC(CC)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L440-L477` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L407-L408) · [Before (L440-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L440-L477)

```diff
-           };
-           OW(), jW = OW, window.addEventListener("resize", EW);
-           const NW = (0, cW.f)(OW),
-             PW = new ResizeObserver(OW);
-           return PW.observe(iW), () => {
-             PW.disconnect(), NW(), window.removeEventListener("resize", EW), cancelAnimationFrame(mW), jW = null, UW = null, kW = []
-           }
-         }), []), (0, mW.useEffect)((() => {
-           const WW = (0, NW.h)("turnSoundCues", TW),
-             iW = (0, LW.c)(YW);
-           return () => {
-             iW(), WW(), bW.forEach(SW), lW.clear()
-           }
-         }), []), (0, ZW.jsx)("div", {
-           ref: WW,
-           className: "SoundDirections",
- ... (22 more removed lines; see GitHub link above)
+           }))]
+         }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L495-L506` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L414-L420) · [Before (L495-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L495-L506)

```diff
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       (0, mW.useEffect)((() => WW ? function() {
-         const WW = {
-           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
-         };
-         return EW.add(WW), PW(), () => {
-           EW.delete(WW) && PW()
-         }
-       }(iW) : void 0), [WW, iW]), (0, mW.useEffect)((() => {
-         WW && PW()
-       }), [WW, OW])
+       return function(CC) {
+         if (Array.isArray(CC)) return dC(CC)
+       }(CC) || function(CC) {
+         if ("undefined" !== typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
+       }(CC) || TC(CC) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L509-L525` → after: `L423-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L423-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L423-L429) · [Before (L509-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L509-L525)

```diff
-     function cW() {
-       const WW = [];
-       for (const {
-           element: OW
-         }
-         of EW) {
-         var iW;
-         if (null === OW) return {
-           anywhere: !0,
-           boxes: []
-         };
-         const mW = null === (iW = OW.current) || void 0 === iW ? void 0 : iW.getBoundingClientRect();
-         mW && mW.width > 0 && WW.push(mW)
-       }
-       return {
-         anywhere: !1,
- ... (1 more removed lines; see GitHub link above)
+     function BC(CC, DC) {
+       var lC = Object.keys(CC);
+       if (Object.getOwnPropertySymbols) {
+         var oC = Object.getOwnPropertySymbols(CC);
+         DC && (oC = oC.filter((function(DC) {
+           return Object.getOwnPropertyDescriptor(CC, DC).enumerable
+         }))), lC.push.apply(lC, oC)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L530-L531` → after: `L435-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L435-L441) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L530-L531)

```diff
-       return NW.add(WW), () => {
-         NW.delete(WW)
+       for (var DC = 1; DC < arguments.length; DC++) {
+         var lC = null != arguments[DC] ? arguments[DC] : {};
+         DC % 2 ? BC(Object(lC), !0).forEach((function(DC) {
+           ZC(CC, DC, lC[DC])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : BC(Object(lC)).forEach((function(DC) {
+           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
+         }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L546-L547` → after: `L446-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L446-L452) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L546-L547)

```diff
-     function NW(WW) {
-       return mW !== WW && (mW = WW, !0)
+     function ZC(CC, DC, lC) {
+       return DC in CC ? Object.defineProperty(CC, DC, {
+         value: lC,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : CC[DC] = lC, CC
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L549-L612` → after: `L454-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L454-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L454-L472) · [Before (L549-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L549-L612)

```diff
-   },
-   42192: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       startPadGameplay: () => KW
-     });
-     OW(42060);
-     var mW = OW(42067),
-       EW = OW(2478),
-       NW = OW(25),
-       PW = OW(40274),
-       LW = OW(2350),
-       cW = OW(40298),
-       wW = OW(27),
-       tW = OW(2365),
-       ZW = OW(39615),
-       xW = OW(10079),
- ... (48 more removed lines; see GitHub link above)
+ 
+     function UC(CC, DC) {
+       return function(CC) {
+         if (Array.isArray(CC)) return CC
+       }(CC) || function(CC, DC) {
+         var lC = null == CC ? null : "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
+         if (null == lC) return;
+         var oC, aC, PC = [],
+           AC = !0,
+           KC = !1;
+         try {
+           for (lC = lC.call(CC); !(AC = (oC = lC.next()).done) && (PC.push(oC.value), !DC || PC.length !== DC); AC = !0);
+         } catch (LC) {
+           KC = !0, aC = LC
+         } finally {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L615-L723` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L475-L478) · [Before (L615-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L615-L723)

```diff
-       };
-     var MW = OW(42086);
-     OW(38866), OW(9966);
-     OW(9976).e;
-     const KW = () => {
-       const WW = (0, MW.b)((() => {
-           const WW = {
-             x: 0,
-             y: 0,
-             magnitude: 0,
-             headingOffset: 0,
-             jumpHeld: !1,
-             jumpPressedSinceTick: !1,
-             crouchHeld: !1,
-             running: !1,
-             sprintHeld: !1
- ... (93 more removed lines; see GitHub link above)
+         return PC
+       }(CC, DC) || TC(CC, DC) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L744` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L482-L486) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L744)

```diff
-       iW.heading = WW.heading, iW.pitch = WW.pitch
+       if (CC) {
+         if ("string" === typeof CC) return dC(CC, DC);
+         var lC = Object.prototype.toString.call(CC).slice(8, -1);
+         return "Object" === lC && CC.constructor && (lC = CC.constructor.name), "Map" === lC || "Set" === lC ? Array.from(CC) : "Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC) ? dC(CC, DC) : void 0
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L748-L759` → after: `L490-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L490-L492) · [Before (L748-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L748-L759)

```diff
-       const OW = iW - WW;
-       return OW - EW * Math.floor((OW + Math.PI) / EW)
-     }
- 
-     function cW(WW, iW, OW) {
-       return WW + LW(WW, iW) * OW
-     }
- 
-     function wW(WW) {
-       if (!Number.isFinite(WW)) return WW;
-       const iW = WW - EW * Math.floor(WW / EW);
-       return iW < EW ? iW : 0
+       (null == DC || DC > CC.length) && (DC = CC.length);
+       for (var lC = 0, oC = new Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
+       return oC
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L763-L767` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L524-L525) · [Before (L763-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L763-L767)

```diff
-       return WW + LW(WW, iW)
-     }
- 
-     function ZW(WW) {
-       return Math.max(-mW, Math.min(mW, WW))
+       var lC = "application/x-moz-file" === CC.type || (0, jC.b)(CC, DC);
+       return [lC, lC ? null : tC(DC)]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L771-L772` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L529-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L529-L536) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L771-L772)

```diff
-       const mW = Math.cos(iW);
-       return OW[0] = mW * Math.sin(WW), OW[1] = -Math.sin(iW), OW[2] = mW * Math.cos(WW), OW
+       if (WC(CC.size))
+         if (WC(DC) && WC(lC)) {
+           if (CC.size > lC) return [!1, FC(lC)];
+           if (CC.size < DC) return [!1, JC(DC)]
+         } else {
+           if (WC(DC) && CC.size < DC) return [!1, JC(DC)];
+           if (WC(lC) && CC.size > lC) return [!1, FC(lC)]
+         } return [!0, null]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L775-L777` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L539-L540) · [Before (L775-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L775-L777)

```diff
-     function lW(WW, iW, OW, mW) {
-       const EW = Math.sqrt(WW * WW + OW * OW);
-       return EW < NW && Math.abs(iW) < NW || (EW >= NW && (mW.heading = Math.atan2(WW, OW)), mW.pitch = ZW(Math.atan2(-iW, EW) + 0)), mW
+     function WC(CC) {
+       return void 0 !== CC && null !== CC
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L780-L781` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L543-L544) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L780-L781)

```diff
-     function AW(WW, iW) {
-       return lW(WW[0], WW[1], WW[2], iW)
+     function mC(CC) {
+       return "function" === typeof CC.isPropagationStopped ? CC.isPropagationStopped() : "undefined" !== typeof CC.cancelBubble && CC.cancelBubble
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L784-L785` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L547-L550) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L784-L785)

```diff
-     function bW(WW, iW, OW) {
-       return lW(iW[0] - WW[0], iW[1] - WW[1], iW[2] - WW[2], OW)
+     function fC(CC) {
+       return CC.dataTransfer ? Array.prototype.some.call(CC.dataTransfer.types, (function(CC) {
+         return "Files" === CC || "application/x-moz-file" === CC
+       })) : !!CC.target && !!CC.target.files
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L798-L804` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L553-L554) · [Before (L798-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L798-L804)

```diff
-     function cW(WW, iW) {
-       var OW, cW, wW;
-       if (!EW.d.get("isKeydownEnabled") || WW.repeat) return;
-       const tW = WW.code;
-       "Escape" === WW.key ? (0, PW.h)(WW) : null !== (OW = LW.v.OpenSettings) && void 0 !== OW && OW.includes(tW) ? (0, PW.s)(WW, mW.m.SETTINGS) : null !== (cW = LW.v.OpenCharacterCustomization) && void 0 !== cW && cW.includes(tW) ? (0, NW.e)() || (0, PW.s)(WW, mW.m.CUSTOMISATION … [truncated]
-         showDebugOverlay: !EW.d.get("showDebugOverlay")
-       })
+     function GC(CC) {
+       CC.preventDefault()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L827-L828` → after: `L558-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L558-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L558-L564) · [Before (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L827-L828)

```diff
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.j;
-       (0, NW.h)(WW, LW)
+       for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
+       return function(CC) {
+         for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
+         return DC.some((function(DC) {
+           return !mC(CC) && DC && DC.apply(void 0, [CC].concat(oC)), mC(CC)
+         }))
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L831-L832` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L567-L568) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L831-L832)

```diff
-     function ZW() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.j).setItem(wW, !0)
+     function zC(CC) {
+       return "audio/*" === CC || "video/*" === CC || "image/*" === CC || "text/*" === CC || /\w+\/[-+.\w]+/g.test(CC)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L835-L837` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L571-L572) · [Before (L835-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L835-L837)

```diff
-     function xW() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.j;
-       return (0, NW.b)(WW, LW)
+     function YC(CC) {
+       return /^.*\.[\w]+$/.test(CC)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L841-L860` → after: `L580-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L580-L586) · [Before (L841-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L841-L860)

```diff
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PW.j;
-       const OW = (0, NW.b)(iW, LW),
-         tW = function(WW) {
-           const iW = WW.getItem(cW);
-           return "string" !== typeof iW ? null : iW
-         }(iW),
-         ZW = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.j).getItem(wW)
-         }(iW);
-       let xW;
-       return xW = null !== OW && null !== tW && (0, NW.e)(iW, LW) && function(WW, iW, OW) {
-           const EW = (0, mW.Tb)(WW),
-             NW = (0, mW.Tb)(iW),
-             PW = (0, mW.Lb)(WW),
-             LW = (0, mW.Lb)(iW);
-           return !(EW !== NW || !OW) || EW === NW && PW === LW
- ... (4 more removed lines; see GitHub link above)
+       return function(CC) {
+         if (Array.isArray(CC)) return PD(CC)
+       }(CC) || function(CC) {
+         if ("undefined" !== typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
+       }(CC) || aD(CC) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L887-L889` → after: `L589-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L589-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L589-L612) · [Before (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L887-L889)

```diff
-     function KW() {
-       var WW, iW;
-       return [...null !== (WW = navigator.languages) && void 0 !== WW ? WW : [null !== (iW = navigator.language) && void 0 !== iW ? iW : "none"], "EN-gb"]
+     function oD(CC, DC) {
+       return function(CC) {
+         if (Array.isArray(CC)) return CC
+       }(CC) || function(CC, DC) {
+         var lC = null == CC ? null : "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
+         if (null == lC) return;
+         var oC, aC, PC = [],
+           AC = !0,
+           KC = !1;
+         try {
+           for (lC = lC.call(CC); !(AC = (oC = lC.next()).done) && (PC.push(oC.value), !DC || PC.length !== DC); AC = !0);
+         } catch (LC) {
+           KC = !0, aC = LC
+         } finally {
+           try {
+             AC || null == lC.return || lC.return()
+ ... (8 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L892-L936` → after: `L615-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L615-L619) · [Before (L892-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L892-L936)

```diff
-     function SW(WW, iW, OW, SW, YW) {
-       const yW = (0, mW.i)(iW) ? (0, mW.n)(iW) : null,
-         TW = WW.isLoggedIn() && void 0 !== (0, EW.c)(NW.k, lW.siteUsed) ? (0, sW.g)() : null,
-         JW = {
-           cookies: (0, AW.getAllCookiesForGameNameWithVariation)(iW),
-           isMobile: (0, xW.isMobile)(),
-           isUsingCustomGameTexturePack: null !== yW && YW(yW),
-           generalCookies: {
-             joinDiscord: !!UW.i.getItem("DiscordPressed"),
-             newGo: ZW.c,
-             ...WW.getMetricsCookies(),
-             trafficCode: SW,
-             compliance: xW.compliance
-           },
-           browserInfo: {
-             ua: window.navigator.userAgent,
- ... (29 more removed lines; see GitHub link above)
+     function aD(CC, DC) {
+       if (CC) {
+         if ("string" === typeof CC) return PD(CC, DC);
+         var lC = Object.prototype.toString.call(CC).slice(8, -1);
+         return "Object" === lC && CC.constructor && (lC = CC.constructor.name), "Map" === lC || "Set" === lC ? Array.from(CC) : "Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC) ? PD(CC, DC) : void 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L986-L987` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L623-L626) · [Before (L986-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L986-L987)

```diff
-     function cW(WW) {
-       return PW.find((iW => iW.name === WW))
+     function PD(CC, DC) {
+       (null == DC || DC > CC.length) && (DC = CC.length);
+       for (var lC = 0, oC = new Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
+       return oC
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L990-L991` → after: `L629-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L629-L637) · [Before (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L990-L991)

```diff
-     function wW(WW) {
-       return null === WW ? void 0 : LW.get(WW)
+     function AD(CC, DC) {
+       var lC = Object.keys(CC);
+       if (Object.getOwnPropertySymbols) {
+         var oC = Object.getOwnPropertySymbols(CC);
+         DC && (oC = oC.filter((function(DC) {
+           return Object.getOwnPropertyDescriptor(CC, DC).enumerable
+         }))), lC.push.apply(lC, oC)
+       }
+       return lC
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L999-L1000` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L641-L649) · [Before (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L999-L1000)

```diff
-       var iW, OW;
-       return null !== (iW = null === (OW = wW(WW)) || void 0 === OW ? void 0 : OW.kind.family) && void 0 !== iW ? iW : lW(WW)
+       for (var DC = 1; DC < arguments.length; DC++) {
+         var lC = null != arguments[DC] ? arguments[DC] : {};
+         DC % 2 ? AD(Object(lC), !0).forEach((function(DC) {
+           LD(CC, DC, lC[DC])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : AD(Object(lC)).forEach((function(DC) {
+           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
+         }))
+       }
+       return CC
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1003-L1005` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L652-L658) · [Before (L1003-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L1003-L1005)

```diff
-     function lW(WW) {
-       var iW;
-       return null === WW ? null : null !== (iW = ZW.get(WW)) && void 0 !== iW ? iW : null
+     function LD(CC, DC, lC) {
+       return DC in CC ? Object.defineProperty(CC, DC, {
+         value: lC,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : CC[DC] = lC, CC
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1009-L1012` → after: `L661-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L661-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L661-L667) · [Before (L1009-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L1009-L1012)

```diff
-     function AW() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
-         let WW = 0;
-         for (const iW of PW) WW = Math.max(WW, iW.stillId, iW.sourceId, iW.fallingId, ...iW.flowingIds);
+     function vD(CC, DC) {
+       if (null == CC) return {};
+       var lC, oC, aC = function(CC, DC) {
+         if (null == CC) return {};
+         var lC, oC, aC = {},
+           PC = Object.keys(CC);
+         for (oC = 0; oC < PC.length; oC++) lC = PC[oC], DC.indexOf(lC) >= 0 || (aC[lC] = CC[lC]);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1014-L1018` → after: `L669-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L669-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L669-L672) · [Before (L1014-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L1014-L1018)

```diff
-       }() + 1;
-       const iW = new Uint8Array(WW);
-       for (const OW of PW) {
-         const mW = ("water" === OW.family ? 1 : 2) << 4;
-         for (const EW of [OW.stillId, OW.sourceId, OW.fallingId, ...OW.flowingIds]) EW < WW && (iW[EW] = mW)
+       }(CC, DC);
+       if (Object.getOwnPropertySymbols) {
+         var PC = Object.getOwnPropertySymbols(CC);
+         for (oC = 0; oC < PC.length; oC++) lC = PC[oC], DC.indexOf(lC) >= 0 || Object.prototype.propertyIsEnumerable.call(CC, lC) && (aC[lC] = CC[lC])
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1022-L1042` → after: `L676-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L676-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L676-L1075) · [Before (L1022-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L1022-L1042)

```diff
-   },
-   40189: (WW, iW, OW) => {
-     function mW(WW, iW, OW, mW, EW) {
-       var NW = {};
-       return Object.keys(mW).forEach((function(WW) {
-         NW[WW] = mW[WW]
-       })), NW.enumerable = !!NW.enumerable, NW.configurable = !!NW.configurable, ("value" in NW || NW.initializer) && (NW.writable = !0), NW = OW.slice().reverse().reduce((function(OW, mW) {
-         return mW(WW, iW, OW) || OW
-       }), NW), EW && void 0 !== NW.initializer && (NW.value = NW.initializer ? NW.initializer.call(EW) : void 0, NW.initializer = void 0), void 0 === NW.initializer && (Object.defineProperty(WW, iW, NW), NW = null), NW
-     }
-     OW.d(iW, {
-       c: () => mW
-     })
-   },
-   40181: (WW, iW, OW) => {
-     function mW(WW, iW, OW, mW) {
- ... (5 more removed lines; see GitHub link above)
+     var bD = (0, oC.forwardRef)((function(CC, DC) {
+       var lC = CC.children,
+         aC = kD(vD(CC, NC)),
+         PC = aC.open,
+         AC = vD(aC, pC);
+       return (0, oC.useImperativeHandle)(DC, (function() {
+         return {
+           open: PC
+         }
+       }), [PC]), oC.createElement(oC.Fragment, null, lC(KD(KD({}, AC), {}, {
+         open: PC
+       })))
+     }));
+     bD.displayName = "Dropzone";
+     var cD = {
+       disabled: !1,
+ ... (384 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1045-L1047` → after: `L1078-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L1078-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/123.js#L1078-L1115) · [Before (L1045-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/123.js#L1045-L1047)

```diff
-     OW.d(iW, {
-       e: () => mW
-     })
+ 
+     function QD(CC, DC) {
+       switch (DC.type) {
+         case "focus":
+           return KD(KD({}, CC), {}, {
+             WJ: !0
+           });
+         case "blur":
+           return KD(KD({}, CC), {}, {
+             WJ: !1
+           });
+         case "openDialog":
+           return KD(KD({}, hD), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/124.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/124.js#L4-L7)

```diff
-   5807: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => EW,
-       f: () => NW
+   6162: (CC, DC, lC) => {
+     function oC(CC) {
+       return oC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
+         return typeof CC
+       } : function(CC) {
+         return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
+       }, oC(CC)
+     }
+     Object.defineProperty(DC, "__esModule", {
+       value: !0
+     }), DC.default = void 0;
+     var aC = cC(lC(1214)),
+       PC = function(CC, DC) {
+         if (!DC && CC && CC.__esModule) return CC;
+         if (null === CC || "object" !== oC(CC) && "function" !== typeof CC) return {
+           default: CC
+ ... (427 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L9-L1403` → after: `L448-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L448-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/124.js#L448-L799) · [Before (L9-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/124.js#L9-L1403)

```diff
-     var mW = OW(5766);
-     const EW = "Air",
-       NW = Object.freeze(new mW.h(EW, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   28184: WW => {
-     WW.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
-   34226: WW => {
-     WW.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
-   },
-   34231: WW => {
-     WW.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
-   },
-   28186: WW => {
-     WW.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
- ... (1379 more removed lines; see GitHub link above)
+     var nC = xC;
+     DC.default = nC
+   },
+   6160: (CC, DC, lC) => {
+     var oC;
+     DC.b = void 0;
+     var aC = ((oC = lC(6162)) && oC.__esModule ? oC : {
+       default: oC
+     }).default;
+     DC.b = aC
+   },
+   6170: (CC, DC) => {
+     Object.defineProperty(DC, "__esModule", {
+       value: !0
+     }), DC.capitalize = function(CC) {
+       return CC.charAt(0).toUpperCase() + CC.substr(1)
+ ... (336 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [125];
+ export const ids = [125, 721];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L4)

```diff
-   37474: (WW, iW, OW) => {
+   6131: (CC, DC, lC) => {
+     var oC = lC(6135);
+ 
+     function aC() {}
+ 
+     function PC() {}
+     PC.resetWarningCache = aC, CC.exports = function() {
+       function CC(CC, DC, lC, aC, PC, AC) {
+         if (AC !== oC) {
+           var KC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw KC.name = "Invariant Violation", KC
+         }
+       }
+ 
+       function DC() {
+         return CC
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L42` → after: `L56-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L56-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L56-L66) · [Before (L6-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L42)

```diff
-       CreateCustomLobby: () => nW
-     });
-     OW(37480);
-     var mW = OW(5318),
-       EW = OW(62),
-       NW = OW(1782),
-       PW = OW(1089),
-       LW = OW.n(PW),
-       cW = OW(4292),
-       wW = OW(1111),
-       tW = OW(1185),
-       ZW = OW(5282),
-       xW = OW(1532),
-       lW = OW(37486),
-       AW = OW(1172),
-       bW = OW(1365),
- ... (21 more removed lines; see GitHub link above)
+       default: () => bC
+     });
+     var oC = lC(1763),
+       aC = lC(1700),
+       PC = lC(1312),
+       AC = lC(7832),
+       KC = lC(7808),
+       LC = lC(7792),
+       vC = lC(1431);
+ 
+     function bC() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L45-L194` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L69-L76) · [Before (L45-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L45-L194)

```diff
-       } = (0, AW.B)(), vW = (0, jW.useNavigatePreserveSearch)(), [gW, DW] = (0, EW.useState)("Enter"), [VW, pW] = (0, EW.useState)(""), fW = EW.useRef(null), CW = null === (iW = KW.d[uW]) || void 0 === iW ? void 0 : iW.showWorldsInsteadOfCustomLobbies, XW = CW ? 1 : null === (OW  … [truncated]
-       dW || (dW = "classic_creative" === uW || "classic_creativeFlat" === uW ? "creative" : "classic" === uW ? "peaceful" : "survival");
-       const RW = {
-         baseOptions: {
-           gameNameWithVariation: CW ? "classic" : uW,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
-           mapType: "classic_creativeFlat" === uW ? "flat" : "default",
-           schematicIdList: []
- ... (134 more removed lines; see GitHub link above)
+       } = (0, PC.E)(), DC = (0, oC.useNavigatePreserveSearch)();
+       return (0, KC.e)(), (0, vC.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, vC.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, vC.jsx)(aC.c, {
+             onClick: () => {
+               DC(LC.P)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L196-L197` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L78) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L196-L197)

```diff
-             maxLength: YW.T,
-             defaultValue: GW.baseOptions.name
+             children: CC("shaderPackListing:backToPacks")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L199-L221` → after: `L80-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L80-L87) · [Before (L199-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L199-L221)

```diff
-         });
-       return (0, HW.jsxs)("div", {
-         className: LW()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === gW,
-           AdvancedMode: BW
-         }),
-         children: ["Success" === gW && (0, HW.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, HW.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, HW.jsx)(TW.c, {
-               name: "check"
-             }), (0, HW.jsx)(kW.d, {})]
-           }), (0, HW.jsx)("div", {
-             className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
-             children: (0, HW.jsx)(xW.n, {
- ... (7 more removed lines; see GitHub link above)
+         }), (0, vC.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: CC("shaderPackListing:publishTitle")
+         }), (0, vC.jsx)(AC.ShaderPackPublishForm, {
+           existing: null,
+           onPublished: CC => {
+             DC((0, LC.U)(CC.packId), {
+               replace: !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L597-L602` → after: `L93-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L93-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L93-L328) · [Before (L597-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L597-L602)

```diff
- 
-     function xW(WW) {
-       let {
-         ownedSchematics: iW,
-         currentWorldSchematicId: OW,
-         onClose: mW
+   },
+   7808: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => hC,
+       f: () => kC,
+       i: () => cC,
+       j: () => QC
+     });
+     var oC = lC(81),
+       aC = lC(7801),
+       PC = lC(1750),
+       AC = lC(7792),
+       KC = lC(7811),
+       LC = lC(1228);
+     const vC = "shaderPackListingView",
+       bC = "shaderPackListingFilterOpen";
+ ... (220 more added lines; see GitHub link above)
```
